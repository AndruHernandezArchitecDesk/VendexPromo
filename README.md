# Vendex Promo Web

Sitio web promocional y plataforma de registro para **Vendex 2.0**, el ERP de
mostrador con facturación electrónica para Ecuador, inventario por sucursal,
crédito, caja, reportería y el agente de IA **Vetxi**.

El análisis funcional y técnico completo está en
[`docs/Analisis_Vendex_PromoWeb.md`](docs/Analisis_Vendex_PromoWeb.md) y la
información de producto en [`docs/PRESENTACION_VENDEX.md`](docs/PRESENTACION_VENDEX.md).

## Estado actual

- **Fase 2 — Base técnica:** resuelta.
- **Fase 3 — Sitio público:** implementada (landing responsive, secciones de
  producto, galería de capturas reales del sistema, SRI, Vetxi, cómo funciona,
  preguntas frecuentes y contacto con persistencia real en PostgreSQL).
- **Fases 4 a 6 — Cuentas, pruebas, descargas y administración:** pendientes.
  Requieren cerrar las decisiones de la sección 17 del análisis (política de
  prueba, RUC/duplicados, activación, proveedor SMTP, alojamiento del instalador
  y textos legales).

## Arquitectura

Monolito modular con la regla de dependencia de Clean Architecture (las capas
externas dependen de las internas; el dominio no conoce infraestructura).

```
VendexPromo/
├── docs/                         Análisis y presentación de producto
├── frontend/                     React 19 + TypeScript + Vite
│   └── src/
│       ├── modules/landing/      Landing page (contenido, secciones, estilos)
│       └── shared/               Marcas, íconos y cliente del API de contacto
└── backend/
    ├── Vendex.PromoWeb.slnx
    └── Vendex.PromoWeb/          ASP.NET Core 10 (Minimal APIs + EF Core)
        ├── Catalog/              Dominio, aplicación, infraestructura y API de características
        ├── Contacts/             Dominio, aplicación, infraestructura y API de contacto
        ├── Infrastructure/       DbContext y migraciones de PostgreSQL
        └── Shared/               Manejo global de errores
```

Cada módulo del backend se divide en `Domain`, `Application`, `Infrastructure`
y `Api`. Las consultas públicas leen de PostgreSQL; el formulario de contacto
valida en el cliente y en el servidor y guarda cada solicitud en
`contact_messages`.

## Requisitos del entorno

Este equipo ya tiene lo necesario instalado en el perfil del usuario:

- .NET SDK 10 en `~/.dotnet` (enlazado en `~/.local/bin/dotnet`).
- Node.js 22 y npm.
- PostgreSQL 18. El cluster de desarrollo vive en
  `~/.local/share/vendex-promo/pgdata`, escucha en `127.0.0.1:5433` y tiene la
  base `dbVendex_promoWeb` con el usuario `vendex` (autenticación `trust` local
  solo para desarrollo).

## Cómo levantar el proyecto en desarrollo

Con un solo comando se levanta todo: PostgreSQL (si está detenido), el backend
compilado y el frontend Vite.

```bash
./dev.sh            # o: npm run dev   (desde la raíz del proyecto)
```

Salida esperada:

```
✓ PostgreSQL ya está corriendo en 127.0.0.1:5433
✓ Backend compilado
✓ Backend listo en http://localhost:5272

  Vendex Promo Web — desarrollo
  Página:  http://localhost:5173
  Backend: http://localhost:5272
  Logs:    .dev/backend.log
  Ctrl+C detiene el frontend y el backend (PostgreSQL queda activo).

→ Iniciando frontend Vite en http://localhost:5173 ...
  ➜  Local:   http://localhost:5173/
```

- Página: `http://localhost:5173` (Vite reenvía `/api/*` al backend, por eso no
  hace falta configurar CORS en desarrollo).
- Backend: `http://localhost:5272`. En `Development` aplica automáticamente las
  migraciones pendientes al arrancar.
- `Ctrl+C` detiene el frontend y el backend. PostgreSQL queda activo para el
  siguiente arranque.
- Si un servicio ya estaba corriendo, el script lo reutiliza en lugar de
  duplicarlo. Los logs quedan en `.dev/backend.log` y `.dev/build.log`.

Otros subcomandos:

```bash
./dev.sh status     # estado de PostgreSQL, backend y frontend
./dev.sh stop       # detiene frontend y backend (PostgreSQL queda activo)
./dev.sh restart    # reinicia frontend y backend
```

Variables opcionales: `VENDEX_API_PORT` (5272), `VENDEX_WEB_PORT` (5173),
`VENDEX_PGPORT` (5433), `VENDEX_PGDATA` y `VENDEX_PGBIN`.

### Levantar los servicios por separado (alternativa manual)

1. **PostgreSQL de desarrollo** (si no está corriendo):

   ```bash
   /usr/lib/postgresql/18/bin/pg_ctl \
     -D ~/.local/share/vendex-promo/pgdata \
     -o "-p 5433 -k /tmp -c listen_addresses=127.0.0.1" \
     -l ~/.local/share/vendex-promo/postgres.log start
   ```

2. **Backend** (en una terminal):

   ```bash
   cd backend
   dotnet run --project Vendex.PromoWeb/Vendex.PromoWeb.csproj
   ```

   Queda en `http://localhost:5272`.

3. **Frontend** (en otra terminal):

   ```bash
   cd frontend
   npm run dev
   ```

   Queda en `http://localhost:5173`.

## API pública disponible

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/health` | Estado del servicio y de la base de datos |
| `GET` | `/api/public/product` | Resumen de Vendex 2.0 y Vetxi |
| `GET` | `/api/public/features` | Características publicadas en `catalog_features` |
| `POST` | `/api/public/contact` | Crea una solicitud de contacto (límite: 5 por minuto por IP) |

El endpoint de contacto responde `201 Created` con el identificador de la
solicitud y un mensaje de confirmación. Los errores de validación responden
`400` con `errors` por campo usando `ProblemDetails`.

Pruebas rápidas con `curl` o con
[`backend/Vendex.PromoWeb/Vendex.PromoWeb.http`](backend/Vendex.PromoWeb/Vendex.PromoWeb.http):

```bash
curl -s http://localhost:5272/api/health

curl -s -X POST http://localhost:5272/api/public/contact \
  -H 'Content-Type: application/json' \
  -d '{
    "fullName": "Juan Pérez",
    "companyName": "Repuesteras SA",
    "email": "juan@example.com",
    "phone": "0999999999",
    "interest": "demo",
    "message": "Quisiera una demostración de Vendex para mi negocio."
  }'
```

Valores de `interest`: `trial`, `demo` o `info`.

## Base de datos

- `contact_messages`: solicitudes del formulario (`full_name`, `company_name`,
  `email`, `phone`, `interest`, `message`, `status`, `created_at`), con
  restricciones `CHECK` e índices por fecha y por estado + fecha.
- `catalog_features`: características públicas del producto (16 registros
  semilla); se consultan por `is_published` y `sort_order`.

Migraciones con EF Core (desde `backend/`):

```bash
dotnet tool run dotnet-ef migrations add NombreMigracion \
  --project Vendex.PromoWeb/Vendex.PromoWeb.csproj \
  --output-dir Infrastructure/Persistence/Migrations
```

La cadena de conexión de desarrollo está en
`backend/Vendex.PromoWeb/appsettings.Development.json`. En producción debe
sobrescribirse con variables de entorno o secretos del servidor.

## Comandos útiles

```bash
# Raíz del proyecto
npm run dev         # equivale a ./dev.sh
npm run stop        # detiene frontend y backend
npm run status      # muestra el estado

# Frontend
cd frontend
npm run lint
npm run build
npm run preview

# Backend
cd backend
dotnet build Vendex.PromoWeb.slnx
```

## Criterios de seguridad ya aplicados

- El certificado `.p12` del cliente nunca se solicita ni se envía por la web.
- El formulario revalida todo en el servidor (longitudes, correo, interés y
  mensaje) además de la validación inmediata en el navegador.
- Los errores no controlados responden `ProblemDetails` sin filtrar detalles
  internos.
- Límite de peticiones en el formulario público (5/minuto por IP).
- La landing no usa cookies ni rastreadores de terceros.

## Capturas y recursos de marca

La landing usa recursos derivados del sistema y de la identidad oficial de
Vendex. Los archivos publicados viven solo en
`frontend/src/assets/capturas/` y `frontend/src/assets/brand/` (WebP
optimizado); los PDF/ODT originales y las imágenes sin tratar no se guardan en
el repositorio.

- **Capturas reales de Vendex 2.0:** dashboard en los temas Claro, Cyberpunk,
  Pink Blossom y Nature Breeze, además de facturación, inventario, caja,
  reportería y login. Son capturas reales con datos de demostración; los datos
  sensibles se difuminaron directamente en el mapa de bits (saludo del usuario,
  datos de contacto del emisor, nombres de empresa ilegibles reemplazados por
  «MI EMPRESA»).
- **Factura electrónica real:** RIDE de una factura autorizada por el SRI en
  ambiente de pruebas, recortada antes del pie de página. El logotipo, nombre,
  RUC y contacto del emisor, el número de autorización y el código de barras con
  la clave de acceso están difuminados en la imagen.
- **Marca oficial:** la «V» del logotipo Vendex se usa en el encabezado, pie y
  favicon; las ilustraciones de Vetxi se derivaron de su arte oficial con fondo
  transparente.

## Próximos pasos (Fases 4 a 6)

Antes de continuar con registro, verificación de correo, panel del usuario y
descargas hay que confirmar, como mínimo:

1. Tipo y duración de la prueba (inmediata tras verificar correo o con
   aprobación; límites de funciones/usuarios/datos).
2. Si se exige RUC ecuatoriano o se aceptan empresas de otros países, y cuántos
   usuarios puede tener una empresa.
3. Comportamiento de activación del escritorio (conexión inicial, uso offline).
4. Proveedor SMTP/transaccional y remitente oficial.
5. Plataforma y alojamiento del instalador (por ejemplo, solo Windows).
6. Roles administrativos y textos de términos, privacidad y consentimiento.
