#!/usr/bin/env bash
# Levanta PostgreSQL (si hace falta), el backend ASP.NET Core y el frontend Vite
# con un solo comando.
#
#   ./dev.sh          inicia todo (Ctrl+C detiene frontend y backend)
#   ./dev.sh stop     detiene frontend y backend (PostgreSQL queda corriendo)
#   ./dev.sh status   muestra el estado de los tres servicios
#
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RUN_DIR="$ROOT/.dev"
BACKEND_LOG="$RUN_DIR/backend.log"
BUILD_LOG="$RUN_DIR/build.log"
BACKEND_PID_FILE="$RUN_DIR/backend.pid"

API_PORT="${VENDEX_API_PORT:-5272}"
WEB_PORT="${VENDEX_WEB_PORT:-5173}"
PG_PORT="${VENDEX_PGPORT:-5433}"
PGDATA="${VENDEX_PGDATA:-$HOME/.local/share/vendex-promo/pgdata}"
PG_LOG="$(dirname "$PGDATA")/postgres.log"
DB_NAME="dbVendex_promoWeb"
DB_USER="vendex"

export PATH="$HOME/.dotnet:$HOME/.local/bin:$PATH"

if [ -z "${VENDEX_PGBIN:-}" ]; then
  PGBIN="$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -n 1 || true)"
else
  PGBIN="$VENDEX_PGBIN"
fi

BACKEND_STARTED=0
BACKEND_PID=""
WEB_STARTED=0

mkdir -p "$RUN_DIR"

# ---------------------------------------------------------------------------
# Utilidades
# ---------------------------------------------------------------------------

api_up() {
  curl -fsS --max-time 2 "http://127.0.0.1:$API_PORT/api/health" 2>/dev/null | grep -q '"status"'
}

web_up() {
  curl -fsS --max-time 2 "http://127.0.0.1:$WEB_PORT/" 2>/dev/null | grep -q 'id="root"'
}

pg_up() {
  [ -n "$PGBIN" ] && [ -x "$PGBIN/pg_isready" ] && "$PGBIN/pg_isready" -h 127.0.0.1 -p "$PG_PORT" -q >/dev/null 2>&1
}

port_pid() {
  local port="$1"
  ss -ltnpH "sport = :$port" 2>/dev/null | grep -o 'pid=[0-9]*' | head -n 1 | cut -d= -f2
}

kill_pid() {
  local pid="${1:-}"
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
    kill "$pid" 2>/dev/null || true
  fi
}

wait_port_free() {
  local port="$1"
  local tries="${2:-25}"
  local i
  for ((i = 0; i < tries; i++)); do
    [ -z "$(port_pid "$port")" ] && return 0
    sleep 0.2
  done
  return 1
}

stop_port() {
  local port="$1"
  local pid
  pid="$(port_pid "$port")"
  if [ -n "$pid" ]; then
    kill "$pid" 2>/dev/null || true
    if ! wait_port_free "$port" 20; then
      pid="$(port_pid "$port")"
      kill -9 "$pid" 2>/dev/null || true
    fi
  fi
}

cleanup() {
  local code=$?
  trap - EXIT INT TERM HUP
  if [ "${WEB_STARTED:-0}" = "1" ]; then
    stop_port "$WEB_PORT"
  fi
  if [ "${BACKEND_STARTED:-0}" = "1" ]; then
    echo
    echo "→ Deteniendo backend..."
    kill_pid "$BACKEND_PID"
    if ! wait_port_free "$API_PORT" 25; then
      stop_port "$API_PORT"
    fi
    rm -f "$BACKEND_PID_FILE"
  fi
  exit "$code"
}

trap cleanup EXIT INT TERM HUP

# ---------------------------------------------------------------------------
# PostgreSQL de desarrollo
# ---------------------------------------------------------------------------

ensure_db() {
  if pg_up; then
    echo "✓ PostgreSQL ya está corriendo en 127.0.0.1:$PG_PORT"
  else
    if [ -z "$PGBIN" ] || [ ! -x "$PGBIN/pg_ctl" ]; then
      echo "✗ No encontré PostgreSQL (pg_ctl). Instálalo o define VENDEX_PGBIN."
      return 1
    fi
    if [ ! -s "$PGDATA/PG_VERSION" ]; then
      echo "✗ No existe el cluster de desarrollo en: $PGDATA"
      echo "  Revisa el README.md (sección PostgreSQL) para inicializarlo."
      return 1
    fi

    echo "→ Iniciando PostgreSQL de desarrollo en 127.0.0.1:$PG_PORT..."
    if ! "$PGBIN/pg_ctl" -D "$PGDATA" \
      -o "-p $PG_PORT -k /tmp -c listen_addresses=127.0.0.1" \
      -l "$PG_LOG" start >/dev/null 2>&1; then
      echo "✗ No se pudo iniciar PostgreSQL. Últimas líneas de $PG_LOG:"
      tail -n 15 "$PG_LOG" 2>/dev/null || true
      return 1
    fi

    local i
    for ((i = 0; i < 40; i++)); do
      if pg_up; then break; fi
      sleep 0.25
    done
    if ! pg_up; then
      echo "✗ PostgreSQL no respondió en 127.0.0.1:$PG_PORT."
      return 1
    fi
    echo "✓ PostgreSQL listo en 127.0.0.1:$PG_PORT"
  fi

  # La base debe existir; si el cluster es nuevo, se crea aquí.
  if ! "$PGBIN/psql" -h 127.0.0.1 -p "$PG_PORT" -U "$DB_USER" -d "$DB_NAME" -Atqc "select 1" >/dev/null 2>&1; then
    echo "→ Creando base de datos $DB_NAME..."
    if ! "$PGBIN/createdb" -h 127.0.0.1 -p "$PG_PORT" -U "$DB_USER" "$DB_NAME"; then
      echo "✗ No se pudo crear la base $DB_NAME."
      return 1
    fi
  fi
  return 0
}

# ---------------------------------------------------------------------------
# Backend ASP.NET Core
# ---------------------------------------------------------------------------

ensure_backend() {
  if api_up; then
    echo "✓ Backend ya está corriendo en http://localhost:$API_PORT"
    return 0
  fi

  if ! command -v dotnet >/dev/null 2>&1; then
    echo "✗ No encontré 'dotnet'. Revisa la instalación del SDK (ver README.md)."
    return 1
  fi

  local occupant
  occupant="$(port_pid "$API_PORT")"
  if [ -n "$occupant" ]; then
    echo "✗ El puerto $API_PORT está ocupado por otro proceso (PID $occupant)."
    echo "  Usa ./dev.sh stop o libera el puerto e intenta de nuevo."
    return 1
  fi

  echo "→ Compilando backend..."
  if ! dotnet build "$ROOT/backend/Vendex.PromoWeb.slnx" --nologo -v quiet >"$BUILD_LOG" 2>&1; then
    echo "✗ Falló la compilación del backend:"
    tail -n 25 "$BUILD_LOG"
    return 1
  fi
  echo "✓ Backend compilado"

  local dll="$ROOT/backend/Vendex.PromoWeb/bin/Debug/net10.0/Vendex.PromoWeb.dll"
  if [ ! -f "$dll" ]; then
    echo "✗ No se encontró el ensamblado compilado: $dll"
    return 1
  fi

  echo "→ Iniciando backend en http://localhost:$API_PORT (log: .dev/backend.log)..."
  (
    cd "$ROOT/backend/Vendex.PromoWeb" || exit 1
    export ASPNETCORE_ENVIRONMENT=Development
    export ASPNETCORE_URLS="http://localhost:$API_PORT"
    exec dotnet "$dll"
  ) >"$BACKEND_LOG" 2>&1 &
  BACKEND_PID=$!
  BACKEND_STARTED=1
  echo "$BACKEND_PID" >"$BACKEND_PID_FILE"

  local i
  for ((i = 0; i < 120; i++)); do
    if ! kill -0 "$BACKEND_PID" 2>/dev/null; then
      echo "✗ El backend se detuvo durante el arranque. Últimas líneas del log:"
      tail -n 25 "$BACKEND_LOG"
      BACKEND_STARTED=0
      rm -f "$BACKEND_PID_FILE"
      return 1
    fi
    if api_up; then
      echo "✓ Backend listo en http://localhost:$API_PORT"
      return 0
    fi
    sleep 0.5
  done

  echo "✗ El backend no respondió a tiempo. Últimas líneas de .dev/backend.log:"
  tail -n 25 "$BACKEND_LOG"
  return 1
}

# ---------------------------------------------------------------------------
# Frontend Vite
# ---------------------------------------------------------------------------

start_frontend() {
  if web_up; then
    echo "✓ Frontend ya está corriendo en http://localhost:$WEB_PORT"
    # Si el backend lo levantó este script, se deja vivo porque el frontend lo usa.
    BACKEND_STARTED=0
    rm -f "$BACKEND_PID_FILE"
    return 0
  fi

  if [ -n "$(port_pid "$WEB_PORT")" ]; then
    echo "✗ El puerto $WEB_PORT está ocupado por otro proceso (PID $(port_pid "$WEB_PORT"))."
    echo "  Usa ./dev.sh stop o libera el puerto e intenta de nuevo."
    return 1
  fi

  if [ ! -d "$ROOT/frontend/node_modules" ]; then
    echo "→ Instalando dependencias del frontend..."
    (cd "$ROOT/frontend" && npm install) || return 1
  fi

  echo "→ Iniciando frontend Vite en http://localhost:$WEB_PORT ..."
  cd "$ROOT/frontend" || return 1
  WEB_STARTED=1
  npm run dev -- --host 127.0.0.1 --port "$WEB_PORT" --strictPort
}

# ---------------------------------------------------------------------------
# Comandos
# ---------------------------------------------------------------------------

cmd_start() {
  ensure_db || return 1
  ensure_backend || return 1

  echo
  echo "  Vendex Promo Web — desarrollo"
  echo "  Página:  http://localhost:$WEB_PORT"
  echo "  Backend: http://localhost:$API_PORT"
  echo "  Logs:    .dev/backend.log"
  echo "  Ctrl+C detiene el frontend y el backend (PostgreSQL queda activo)."
  echo

  start_frontend
}

cmd_stop() {
  local stopped=0

  if [ -f "$BACKEND_PID_FILE" ]; then
    local pid
    pid="$(cat "$BACKEND_PID_FILE" 2>/dev/null || true)"
    if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
      echo "→ Deteniendo backend (PID $pid)..."
      kill "$pid" 2>/dev/null || true
      stopped=1
    fi
    rm -f "$BACKEND_PID_FILE"
  fi

  if [ -n "$(port_pid "$WEB_PORT")" ]; then
    echo "→ Deteniendo frontend (PID $(port_pid "$WEB_PORT"))..."
    stop_port "$WEB_PORT"
    stopped=1
  fi

  if [ -n "$(port_pid "$API_PORT")" ]; then
    echo "→ Deteniendo backend (PID $(port_pid "$API_PORT"))..."
    stop_port "$API_PORT"
    stopped=1
  fi

  if [ "$stopped" = "1" ]; then
    echo "✓ Frontend y backend detenidos."
  else
    echo "No había frontend ni backend corriendo."
  fi
  if pg_up; then
    echo "  PostgreSQL sigue activo en 127.0.0.1:$PG_PORT."
  fi
}

cmd_status() {
  if pg_up; then
    echo "PostgreSQL: activo   (127.0.0.1:$PG_PORT)"
  else
    echo "PostgreSQL: detenido"
  fi
  if api_up; then
    echo "Backend:    activo   (http://localhost:$API_PORT)"
  else
    echo "Backend:    detenido"
  fi
  if web_up; then
    echo "Frontend:   activo   (http://localhost:$WEB_PORT)"
  else
    echo "Frontend:   detenido"
  fi
}

case "${1:-start}" in
  start | up | dev)
    cmd_start
    ;;
  stop | down)
    cmd_stop
    ;;
  status)
    cmd_status
    ;;
  restart)
    cmd_stop
    sleep 0.5
    cmd_start
    ;;
  *)
    echo "Uso: ./dev.sh [start|stop|status|restart]"
    echo
    echo "  start    Inicia PostgreSQL (si hace falta), backend y frontend (por defecto)."
    echo "  stop     Detiene frontend y backend. PostgreSQL queda corriendo."
    echo "  status   Muestra el estado de los servicios."
    echo "  restart  Reinicia frontend y backend."
    exit 1
    ;;
esac
