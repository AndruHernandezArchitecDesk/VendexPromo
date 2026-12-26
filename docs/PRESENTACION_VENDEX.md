# Vendex 2.0 — Funcionalidades del sistema

> Documento base para **diapositivas comerciales** y **video promocional**.
> Audiencia: dueños y gerentes de repuesteras. Enfoque en beneficios, con respaldo técnico verificable.

**Pitch en una frase:**
> Vendex es el ERP de mostrador para repuesteras: factura electrónica sin esperas, inventario por sucursal y un asistente con IA que responde con los datos reales del negocio.

---

## Cómo usar este documento

| Parte | Contenido | Uso |
|---|---|---|
| **Parte 1** | 22 diapositivas con mensaje, viñetas, nota del presentador y pantalla a capturar | Armar el deck |
| **Parte 2** | Las funciones más importantes: IA, comprobantes electrónicos, inventario y continuidad | Argumentos de venta y cierre |
| **Parte 3** | Guion de video promocional de 90–120 segundos | Grabar el video |
| **Anexos** | Mapa de pantallas, datos verificables, checklist de producción y versión express de 10 slides | Producción |

**Convenciones:**
- Cada `Diapositiva N` equivale a una slide.
- **Pantalla:** ruta del FXML que se debe capturar o grabar.
- Las notas del presentador están pensadas para 20–40 segundos por slide.

## Contenido

- [Parte 1 — Diapositivas del sistema completo](#parte-1--diapositivas-del-sistema-completo)
- [Parte 2 — Las funciones más importantes](#parte-2--las-funciones-más-importantes)
- [Parte 3 — Guion del video promocional](#parte-3--guion-del-video-promocional-90120-segundos)
- [Anexo A — Mapa de módulos y pantallas](#anexo-a--mapa-de-módulos-y-pantallas)
- [Anexo B — Datos verificables y mensajes permitidos](#anexo-b--datos-verificables-y-mensajes-permitidos)
- [Anexo C — Checklist de producción](#anexo-c--checklist-de-producción)
- [Anexo D — Versión express de 10 slides](#anexo-d--versión-express-de-10-slides)

---

# Parte 1 — Diapositivas del sistema completo

## Diapositiva 1 — Portada

**Mensaje:** Vendex 2.0, el ERP que hace rendir el mostrador de una repuestera.

**Viñetas:**
- Facturación electrónica para Ecuador, sin esperar al SRI.
- Inventario por sucursal, ubicaciones físicas y etiquetas.
- Asistente con inteligencia artificial sobre los datos reales del negocio.
- Funciona online y offline, con respaldos cifrados.

**Nota del presentador:**
> “Vendex no es solo un facturador: es el sistema donde el dueño ve su negocio, el cajero atiende rápido y el bodeguero sabe dónde está cada repuesto.”

**Pantalla:** `src/main/resources/view/DashboardView.fxml`

---

## Diapositiva 2 — El problema del repuestero

**Mensaje:** El mostrador pierde tiempo y dinero en tareas que deberían ser automáticas.

**Viñetas:**
- Facturar toma minutos y el SRI se cae justo cuando hay clientes.
- No se sabe con certeza qué stock hay, ni en qué sucursal o perchero está.
- Las decisiones se toman “a ojo”: qué se vende, qué margen deja, qué reponer.
- La información vive en cuadernos, Excel y la memoria del vendedor.

**Nota del presentador:**
> “Ningún repuestero pierde clientes por falta de repuestos: los pierde por demora en la atención y por no saber qué tiene.”

**Pantalla:** sin captura; usar foto o video del mostrador.

---

## Diapositiva 3 — La solución en cuatro pilares

**Mensaje:** Vendex concentra venta, cumplimiento, inventario e inteligencia en un solo sistema.

**Viñetas:**
1. **Vender rápido:** factura, proforma, notas y guías en segundos.
2. **Cumplir con el SRI:** firma, cola de envío, reintentos y contingencia.
3. **Controlar el inventario:** stock por sucursal, ubicaciones y alertas.
4. **Decidir con datos:** dashboards, análisis IA y reportes.

**Nota del presentador:**
> “Cada pilar resuelve un dolor concreto. Juntos convierten al mostrador en un negocio medible.”

**Pantalla:** `src/main/resources/view/MainView.fxml` (menú lateral completo).

---

## Diapositiva 4 — Mapa de módulos

**Mensaje:** Todo el negocio en un solo menú.

**Viñetas:**
- **Comprobantes:** facturas, proformas, notas de crédito/débito, guías, retenciones, seguimiento SRI.
- **Inventario:** productos, stock, ubicaciones, compras e historiales.
- **Crédito y caja:** cuentas por cobrar/pagar, préstamos, caja diaria.
- **Administración:** empresa, clientes, proveedores, usuarios, roles, respaldos.
- **IA:** asistente, configuración, consumo y análisis.
- **Reportería:** centro de reportes por categorías, con filtros, exportación a Excel/PDF y acceso según permisos; es solo lectura.

**Nota del presentador:**
> “El menú está agrupado por tarea, no por tabla de base de datos. El usuario encuentra lo que necesita sin capacitación técnica, y en Reportería tiene dashboards, ventas, compras, inventario, finanzas, SRI y auditoría en un solo lugar.”

**Pantalla:** `src/main/resources/view/MainView.fxml`

---

## Diapositiva 5 — Ventas y comprobantes

**Mensaje:** Todo el ciclo comercial, desde la cotización hasta el comprobante autorizado.

**Viñetas:**
- **Factura de venta** con precio sin IVA e IVA 15 % automático.
- **Proforma / nota de venta** para cotizar antes de cerrar la venta.
- **Nota de crédito** para devoluciones y **nota de débito** para ajustes, vinculadas a la factura de origen.
- **Guía de remisión** con destinatario, transporte y detalle de mercadería.
- **Retención en la fuente** con documento de sustento.

**Nota del presentador:**
> “El vendedor no cambia de pantalla para cotizar, facturar o corregir: todo el ciclo vive en Comprobantes.”

**Pantalla:** `src/main/resources/view/FacturaView.fxml`, `NotaVentaView.fxml`, `NotaCreditoView.fxml`, `NotaDebitoView.fxml`, `GuiaRemisionView.fxml`, `RetencionView.fxml`

---

## Diapositiva 6 — Facturación electrónica y SRI

**Mensaje:** El cliente se va con su comprobante firmado; el SRI se resuelve en segundo plano.

**Viñetas:**
- Firma electrónica, clave de acceso y **RIDE** generados automáticamente.
- **PDF provisional PENDIENTE** y cola persistente: el mostrador no se bloquea esperando al SRI.
- **Reintentos automáticos** cada 2 minutos, 15 minutos o 1 hora, hasta 24 horas.
- Distingue **rechazo** (requiere corrección) de **caída del servicio** (se reintenta solo).
- **Modo contingencia** para seguir emitiendo notas y guías aunque el SRI esté caído.

**Nota del presentador:**
> “La pregunta que más nos hacen es: ¿y si el SRI se cae? Vendex sigue facturando y reintenta solo. El cliente no espera y el contador no pierde documentos.”

**Pantalla:** `src/main/resources/view/SeguimientoSriView.fxml` y `FacturaView.fxml`

---

## Diapositiva 7 — Agente de IA Vetxi

**Mensaje:** El vendedor deja de buscar en tablas y empieza a preguntar.

**Viñetas:**
- **Chat en lenguaje natural:** “¿Tienen amortiguadores para Hilux 2020?”, “¿Cuánto debe Juan Pérez?”.
- Responde con **stock, precio, margen, ventas y saldo real** del ERP.
- **Venta cruzada justificada** con nivel de evidencia: confirmada, probable o asociación.
- **Verificación de documentos** antes de emitir: cliente, líneas, precios y stock.
- **Roles de IA por licencia:** ventas, inventario y financiero.

**Nota del presentador:**
> “La IA no inventa precios: consulta el ERP con herramientas de solo lectura. Si no sabe, degrada a la búsqueda local y el sistema sigue funcionando.”

**Pantalla:** `src/main/resources/view/ChatWidget.fxml` y `FacturaView.fxml`

---

## Diapositiva 8 — Inventario y stock por sucursal

**Mensaje:** Saber qué hay, dónde está y cuánto vale, en tiempo real.

**Viñetas:**
- **Stock por sucursal** con descuento automático al vender.
- **Ingreso de mercadería** por factura de proveedor o por producto individual.
- **Producto temporal:** crear un repuesto nuevo y venderlo en el mismo acto.
- **Panel de stock negativo** para detectar faltantes y priorizar reposición.
- **Transferencias entre sucursales** (vía API/servicio transaccional) y ajustes con permiso `INVENTARIO_AJUSTAR`.

**Nota del presentador:**
> “El sistema prefiere mostrar el stock negativo a esconderlo: es una señal de negocio, no un error. Así el dueño sabe qué está vendiendo sin haber ingresado.”

**Pantalla:** `src/main/resources/view/InventarioView.fxml` y `GestionStockView.fxml`

---

## Diapositiva 9 — Ubicaciones físicas y etiquetas

**Mensaje:** Cada repuesto tiene un lugar exacto en el almacén.

**Viñetas:**
- **Percheros, secciones y lugares** con código legible (`PERCHERO-B-1`).
- Asignación de producto a un lugar y consulta inversa: dónde está cada repuesto.
- **Etiquetas con código de barras** por producto o por ubicación, con copias numeradas.
- **Hoja A4 de etiquetas** generada desde una factura de ingreso.
- Orden natural por sección, funcione con secciones numéricas o alfabéticas (`A`, `B`, `C`).

**Nota del presentador:**
> “El bodeguero ya no busca a memoria: escanea la etiqueta y sabe qué producto y qué ubicación está mirando.”

**Pantalla:** `src/main/resources/view/UbicacionPercheroView.fxml` e `InventarioView.fxml` (botón de etiqueta)

---

## Diapositiva 10 — Compras y proveedores

**Mensaje:** Del proveedor al perchero, sin doble digitación.

**Viñetas:**
- **Ingreso de facturas de compra** que actualiza stock y costos.
- **Compras registradas** para consultar y auditar lo ingresado.
- **Crédito al proveedor** y cuentas por pagar con fechas de pago.
- Rechazo de **facturas duplicadas** para evitar stock inflado.
- **Historial de compras** por proveedor y por producto.

**Nota del presentador:**
> “Cada compra queda registrada una sola vez, con su costo y su impacto en stock. El dueño deja de depender de la memoria del bodeguero.”

**Pantalla:** `src/main/resources/view/IngresoMercaderiaView.fxml` y `FacturasIngresadasView.fxml`

---

## Diapositiva 11 — Clientes, crédito y préstamos

**Mensaje:** Cobrar y pagar con orden, sin cuadernos paralelos.

**Viñetas:**
- **Clientes** con datos de contacto y fiscales.
- **Cuentas por cobrar:** saldo = facturas pendientes − adelantos.
- **Cuentas por pagar** a proveedores, con adelantos y vencimientos.
- **Préstamos financieros** con cuotas, abonos desde caja y metas de venta.
- **Historial de compras por cliente** para vender mejor la próxima vez.

**Nota del presentador:**
> “El crédito es parte del negocio de repuestos. Vendex lo muestra por cliente y por proveedor, con el saldo siempre actualizado.”

**Pantalla:** `src/main/resources/view/PorCobrarView.fxml`, `PorPagarView.fxml`, `PrestamoView.fxml`

---

## Diapositiva 12 — Caja

**Mensaje:** Apertura, movimientos y cierre con arqueo.

**Viñetas:**
- **Apertura de caja** con usuario, fecha y monto inicial.
- **Movimientos:** ventas en efectivo, gastos y retiros.
- **Cierre y arqueo** para cuadrar el día.
- **Historial de cierres** para auditoría del dueño.

**Nota del presentador:**
> “Al cerrar caja, el sistema deja el día cuadrado y listo para respaldar. No hay que reconstruir movimientos al día siguiente.”

**Pantalla:** `src/main/resources/view/CajaView.fxml`

---

## Diapositiva 13 — Vehículos y compatibilidad

**Mensaje:** Vender el repuesto correcto para el vehículo correcto.

**Viñetas:**
- **Catálogo de vehículos:** marca, modelo, años, motor, combustible y VIN.
- **Búsqueda por VIN** con respaldo en la API pública NHTSA vPIC.
- **Compatibilidad repuesto ↔ vehículo** documentada y consultable.
- **Filtros por marca, modelo y año** en el inventario.
- La IA usa el vehículo como contexto para recomendar mejor.

**Nota del presentador:**
> “La compatibilidad es lo que evita devoluciones: el sistema dice qué repuesto corresponde y con qué evidencia.”

**Pantalla:** `src/main/resources/view/InventarioView.fxml` (filtros de vehículo)

---

## Diapositiva 14 — Reportería: reportes y dashboards

**Mensaje:** La información del negocio, a un clic.

**Viñetas:**
- **Centro de reportes por categorías:** dashboards, ventas, compras, inventario, financiero, tributario (SRI), auditoría y alertas, con acceso según los permisos del rol.
- **Ventas:** reporte de ventas, historial de ventas y proformas, ventas por producto/marca/grupo, por cliente, por vendedor y metas, y utilidad y margen.
- **Compras e inventario:** compras por proveedor, evolución de costos, stock valorizado, Kardex, reposición sugerida, productos sin rotación y clasificación ABC.
- **Financiero y tributario:** cierres y flujo de caja, antigüedad de saldos, estado de cuenta, préstamos y cuotas, comprobantes por estado, resumen de IVA, retenciones y exportación para contador (ATS).
- **Solo lectura y exportable:** filtros por período y sucursal; exportación a Excel/PDF de todas las páginas del filtro, con encabezado, logo y marca de agua; la auditoría de acciones queda restringida al dueño/administrador.

**Nota del presentador:**
> “La información está a un clic: el Centro de reportes agrupa cada consulta por categoría y respeta los permisos de cada persona. El dueño y el contador revisan los números del período y los exportan a Excel o PDF sin tocar la base.”

**Pantalla:** `src/main/resources/view/ReportesHomeView.fxml`, `DashboardView.fxml`, `VentasProductoView.fxml`, `KardexView.fxml` y `ResumenIvaView.fxml`

---

## Diapositiva 15 — Análisis con IA

**Mensaje:** Recomendaciones sobre rotación, márgenes y agotamiento.

**Viñetas:**
- Análisis de **rotación, agotamiento, márgenes y tendencias**.
- Periodos configurables de **7 a 365 días**.
- **Transparencia:** el panel muestra qué datos autorizados se enviaron a la IA.
- Respuestas con supuestos, limitaciones e incertidumbre; sin prometer ganancias.

**Nota del presentador:**
> “No es una bola de cristal: es un analista que mira los números reales del negocio y explica en qué se basa.”

**Pantalla:** `src/main/resources/view/AnalisisIaView.fxml`

---

## Diapositiva 16 — Alertas

**Mensaje:** Los problemas avisan antes de convertirse en pérdidas.

**Viñetas:**
- **Stock bajo** (menos de 5 unidades) y **stock negativo** por producto.
- **Cuentas por cobrar vencidas**, con cliente, RUC y días de atraso.
- **Cuotas de préstamos** vencidas o por vencer en los próximos 2 días.
- **Metas de venta** diarias o semanales no alcanzadas.
- Avisos de **certificado por vencer** y **comprobantes SRI pendientes** en la pantalla principal.

**Nota del presentador:**
> “El sistema no espera a que el dueño pregunte: le avisa cuando un repuesto se agota, una cuenta se vence o una meta no se está cumpliendo.”

**Pantalla:** `src/main/resources/view/AlertaView.fxml`

---

## Diapositiva 17 — Usuarios, roles y multi-sucursal

**Mensaje:** Cada persona ve y hace solo lo que le corresponde.

**Viñetas:**
- **Usuarios** con alta, edición y desactivación inmediata.
- **Roles y permisos granulares** por módulo y acción.
- **Sucursal activa** según el usuario que inicia sesión.
- **Auditoría** de acciones y denegaciones de permisos.
- Un usuario puede operar en varias sucursales.

**Nota del presentador:**
> “El cajero no puede ajustar inventario, el bodeguero no puede emitir facturas y el dueño lo ve todo. El permiso se aplica en la pantalla y en la API.”

**Pantalla:** `src/main/resources/view/UsuariosView.fxml` y `GestionRolesView.fxml`

---

## Diapositiva 18 — Continuidad: offline, sync y respaldos

**Mensaje:** El negocio no se detiene cuando falla internet.

**Viñetas:**
- **Modo offline** con cola local de operaciones.
- **Sincronización automática** al reconectar, con resolución de conflictos.
- **Reserva de secuencias** para seguir facturando sin servidor.
- **Respaldos cifrados** (AES-256), copia offsite y verificación de restauración.
- **Cold standby y recuperación ante desastres** documentados.

**Nota del presentador:**
> “Si se cae internet o el servidor, Vendex sigue vendiendo. Cuando vuelve la conexión, sincroniza y el dueño puede dormir tranquilo.”

**Pantalla:** `src/main/resources/view/ColaOfflineView.fxml` y `BackupView.fxml`

---

## Diapositiva 19 — Administración y configuración

**Mensaje:** Todo lo que la empresa necesita para operar, en un solo lugar.

**Viñetas:**
- **Mi Empresa:** RUC, logo, obligado a llevar contabilidad y agente de retención.
- **Numeración** de comprobantes y puntos de emisión.
- **Firma electrónica**, **correo SMTP**, **marca de agua PDF** y **contingencia SRI**.
- **Clientes, proveedores, códigos, grupos y marcas.**
- **Migraciones de base de datos** y **apariencia** del sistema.

**Nota del presentador:**
> “La configuración está pensada para el administrador, no para el programador: se hace desde la pantalla y queda lista para facturar.”

**Pantalla:** `src/main/resources/view/EmpresaView.fxml`, `NumeracionView.fxml`, `FirmaView.fxml`, `ConfiguracionEmailView.fxml`, `MarcaAguaView.fxml`

---

## Diapositiva 20 — API REST e integraciones

**Mensaje:** Vendex se conecta con otros sistemas cuando el negocio crece.

**Viñetas:**
- Autenticación **Bearer** con token firmado y expiración.
- Endpoints de inventario, vehículos, compatibilidades, transferencias, licencias, respaldos y sincronización.
- **Autorización por permiso** del módulo correspondiente.
- **Idempotencia** para evitar duplicados al reintentar.
- Cliente REST con auto-login y renovación de token.

**Nota del presentador:**
> “Si mañana quieren una tienda web o una app, la API ya está. No hay que rehacer el sistema.”

**Pantalla:** `docs/API_REST.md` (documentación, no pantalla)

---

## Diapositiva 21 — Licencias y activación

**Mensaje:** Control comercial claro para el proveedor y para el cliente.

**Viñetas:**
- Licencia **LOCAL** para el servidor y **CENTRAL** para PCs remotas.
- Activación con clave y fecha de vencimiento.
- **IA sí/no** y **roles de IA** habilitados por licencia.
- **Capacidad de IA** por periodo (tokens) con panel de consumo.
- Alerta temprana cuando la licencia está por vencer.

**Nota del presentador:**
> “La licencia define qué puede usar cada instalación. Si no hay IA, el ERP sigue funcionando con búsqueda local.”

**Pantalla:** `src/main/resources/view/LicenseActivatorView.fxml` y `ConsumoIaView.fxml`

---

## Diapositiva 22 — Cierre: valor por rol

**Mensaje:** Todos ganan con el mismo sistema.

**Viñetas:**
- **Dueño:** ve ventas, márgenes, stock y deudas sin pedir reportes.
- **Cajero:** factura en segundos y no espera al SRI.
- **Bodeguero:** sabe qué hay, dónde está y qué reponer.
- **Contador:** comprobantes autorizados, RIDE y respaldos en orden.

**Nota del presentador:**
> “Vendex no reemplaza a las personas: les quita el trabajo repetitivo para que se dediquen a vender y atender mejor.”

**Pantalla:** `src/main/resources/view/DashboardView.fxml`

---

# Parte 2 — Las funciones más importantes

> Estas cuatro slides son el corazón de la venta. Si el tiempo es corto, usar solo esta parte.

## ⭐ 1. Agente de IA Vetxi

**Qué es:** un asistente conversacional integrado al ERP, representado por el capibara Vetxi, que consulta los datos reales del negocio con herramientas de solo lectura.

**Por qué importa:**
- El vendedor responde en segundos: stock, precio, margen, deuda y última compra.
- Aumenta el ticket con **venta cruzada justificada** (confirmada, probable, asociación).
- Evita errores antes de emitir: **verificación de cliente, líneas, precios y stock**.
- Funciona con **roles** (ventas, inventario, financiero) y **sin IA** el ERP sigue operando.

**Demo de 30 segundos:**
1. Abrir el chat y preguntar: “¿Tienen amortiguadores para Hilux 2020?”.
2. Mostrar stock, precio y margen reales.
3. Preguntar: “¿Qué le vendo a este cliente?” y mostrar la venta cruzada.
4. Abrir una factura y mostrar la verificación antes de guardar.

**Frase de cierre:**
> “La IA no reemplaza al vendedor: le da los datos del negocio en el momento exacto.”

**Pantallas:** `ChatWidget.fxml`, `FacturaView.fxml`

---

## ⭐ 2. Comprobantes electrónicos y SRI

**Qué es:** emisión de facturas, notas de crédito/débito, guías de remisión y retenciones con firma electrónica y envío al SRI, más proformas para cotizar antes de vender.

**Por qué importa:**
- **El cliente no espera:** PDF provisional firmado y cola persistente.
- **Reintentos automáticos** con backoff hasta 24 horas; el negocio no hace nada.
- **Distingue rechazo de caída:** si el SRI rechaza, avisa; si se cae, reintenta.
- **Contingencia:** se puede seguir emitiendo durante una caída prolongada.
- **RIDE y correo automático** al autorizar.

**Demo de 30 segundos:**
1. Emitir una factura con precio sin IVA e IVA 15 %.
2. Mostrar el PDF provisional y la clave de acceso.
3. Abrir Seguimiento SRI y mostrar la cola y el estado.
4. Mostrar el modo contingencia y el banner de estado.

**Frase de cierre:**
> “Vendex factura aunque el SRI falle. El mostrador nunca se detiene.”

**Pantallas:** `FacturaView.fxml`, `SeguimientoSriView.fxml`

---

## ⭐ 3. Inventario y ubicaciones

**Qué es:** control de stock por sucursal, ingresos, compras, ubicaciones físicas, etiquetas y alertas.

**Por qué importa:**
- **Stock en tiempo real** por sucursal, con descuento automático al vender.
- **Producto temporal:** vender un repuesto nuevo sin salir de la factura.
- **Stock negativo visible** para detectar faltantes y reponer a tiempo.
- **Percheros y etiquetas con código de barras** para encontrar cada repuesto.
- **Historial de producto** para saber qué entró y qué salió.

**Demo de 30 segundos:**
1. Buscar un producto y mostrar stock, costo y precio.
2. Abrir Ubicaciones y mostrar secciones `A`, `B`, `C` con sus lugares.
3. Generar una etiqueta con código de barras.
4. Mostrar el panel de stock negativo y una alerta de reposición.

**Frase de cierre:**
> “El dueño sabe qué tiene, dónde está y qué le falta, sin contar cajas.”

**Pantallas:** `InventarioView.fxml`, `UbicacionPercheroView.fxml`, `GestionStockView.fxml`

---

## ⭐ 4. Continuidad operativa

**Qué es:** modo offline, sincronización automática, respaldos cifrados y recuperación ante desastres.

**Por qué importa:**
- Si se cae internet, se sigue facturando con **cola local**.
- Al reconectar, **sincroniza** y resuelve conflictos desde una pantalla clara.
- **Respaldos cifrados** con copia offsite y verificación de restauración.
- **Cold standby:** restaurar en otro equipo y seguir operando.

**Demo de 30 segundos:**
1. Mostrar el estado de conexión y la cola offline.
2. Mostrar una operación pendiente y el botón de reintento.
3. Abrir Respaldos y mostrar el último respaldo verificado.

**Frase de cierre:**
> “La continuidad no se nota cuando todo funciona; se agradece el día que algo falla.”

**Pantallas:** `ColaOfflineView.fxml`, `BackupView.fxml`

---

# Parte 3 — Guion del video promocional (90–120 segundos)

**Objetivo:** mostrar que Vendex resuelve el día a día del mostrador y del dueño.
**Tono:** cercano, rápido, sin tecnicismos.
**Duración objetivo:** 110 segundos.
**Formato:** 1920×1080, 30 fps; versión vertical 9:16 para redes.

| # | Tiempo | Escena | Pantalla a grabar | Texto en pantalla | Voz en off |
|---|---|---|---|---|---|
| 1 | 0–8 s | Hook: mostrador con clientes esperando | Plano del local o dashboard | “¿Cuánto tiempo pierde su mostrador por facturar?” | “Cada minuto esperando es una venta que se va.” |
| 2 | 8–24 s | Factura en segundos | `FacturaView.fxml` | “Factura en segundos · IVA 15 % automático” | “Con Vendex, el cajero factura en segundos, con precio sin IVA e IVA calculado solo.” |
| 3 | 24–40 s | Producto nuevo sin salir de la factura | `FacturaView.fxml` (producto temporal) | “Venda un repuesto nuevo sin salir de la factura” | “Si el repuesto no existe, se crea y se vende en el mismo momento. El stock queda actualizado.” |
| 4 | 40–58 s | SRI sin esperas | `SeguimientoSriView.fxml` | “El SRI se cae. Su mostrador no.” | “El comprobante se firma y se encola. Si el SRI falla, Vendex reintenta solo, hasta 24 horas.” |
| 5 | 58–78 s | IA en acción | `ChatWidget.fxml` | “Pregunte en lenguaje natural” | “¿Tienen amortiguadores para Hilux 2020? El asistente responde con stock, precio y margen reales.” |
| 6 | 78–96 s | Inventario y percheros | `UbicacionPercheroView.fxml` + etiqueta | “Cada repuesto, en su lugar” | “Inventario por sucursal, ubicaciones y etiquetas con código de barras. Todo bajo control.” |
| 7 | 96–106 s | Reportería para decidir | `ReportesHomeView.fxml` + `VentasProductoView.fxml` / `ResumenIvaView.fxml` | “La información, a un clic” | “Ventas, inventario, cartera e IVA en reportes claros, listos para exportar a Excel o PDF.” |
| 8 | 106–115 s | Cierre y CTA | Logo Vendex + dashboard | “Vendex 2.0 · Su repuestera, en otro nivel” | “Vendex: venda más rápido, controle mejor y decida con datos. Solicite su demostración.” |

## Notas de producción

**Antes de grabar:**
- Usar una base de datos de demostración con datos creíbles: 20–30 productos, 5 clientes, 3 facturas y un perchero con secciones `A`, `B` y `C`.
- Verificar licencia con IA activa, certificado de firma vigente y SMTP configurado (o desactivar el envío para la demo).
- Ocultar datos reales de clientes; usar nombres genéricos.
- Tema claro, zoom del sistema al 110–125 % y cursor visible.
- Cerrar notificaciones y ventanas ajenas.

**Durante la grabación:**
- Grabar cada escena por separado y unir en edición.
- Movimientos de mouse lentos y deliberados; evitar clics dobles apresurados.
- Resaltar con un recuadro o zoom los campos clave: IVA, estado SRI, stock, código de ubicación.
- Mantener la música por debajo de la voz y sin letra.

**Después:**
- Subtítulos quemados en español.
- Exportar versión 16:9 y 9:16.
- Incluir el logo y el dato de contacto al final.

---

# Anexo A — Mapa de módulos y pantallas

| Módulo / función | Pantalla (FXML) | Slide |
|---|---|---|
| Dashboard principal | `DashboardView.fxml` | 1, 14, 22 |
| Dashboard de gráficos | `Dashboard2View.fxml` | 14 |
| Centro de reportes (Reportería) | `ReportesHomeView.fxml` | 4, 14 |
| Ingreso de facturas de compra | `IngresoMercaderiaView.fxml` | 10 |
| Compras registradas | `FacturasIngresadasView.fxml` | 10 |
| Proformas / notas de venta | `NotaVentaView.fxml` | 5 |
| Facturas de venta | `FacturaView.fxml` | 5, 6 |
| Notas de crédito | `NotaCreditoView.fxml` | 5 |
| Notas de débito | `NotaDebitoView.fxml` | 5 |
| Guías de remisión | `GuiaRemisionView.fxml` | 5 |
| Retenciones | `RetencionView.fxml` | 5 |
| Seguimiento SRI | `SeguimientoSriView.fxml` | 6 |
| Reporte de ventas | `ComprobanteVentaReporteView.fxml` | 14 |
| Ventas por producto, marca y grupo | `VentasProductoView.fxml` | 14 |
| Ventas por cliente | `VentasClienteView.fxml` | 14 |
| Ventas por vendedor y metas | `VentasVendedorView.fxml` | 14 |
| Utilidad y margen (dueño/administrador) | `UtilidadMargenView.fxml` | 14 |
| Inventario / productos | `InventarioView.fxml` | 8, 9, 13 |
| Ingreso por producto | `IngresoProductoView.fxml` | 8 |
| Stock | `GestionStockView.fxml` | 8 |
| Stock valorizado | `StockValorizadoView.fxml` | 14 |
| Kardex | `KardexView.fxml` | 14 |
| Reposición sugerida | `ReposicionSugeridaView.fxml` | 14 |
| Productos sin rotación | `ProductosSinRotacionView.fxml` | 14 |
| Clasificación ABC | `ClasificacionAbcView.fxml` | 14 |
| Ubicaciones / percheros | `UbicacionPercheroView.fxml` | 9 |
| Cuentas por cobrar | `PorCobrarView.fxml` | 11 |
| Cuentas por pagar | `PorPagarView.fxml` | 11 |
| Préstamos | `PrestamoView.fxml` | 11 |
| Caja | `CajaView.fxml` | 12 |
| Cierres de caja | `CierreCajaView.fxml` | 14 |
| Flujo de caja | `FlujoCajaView.fxml` | 14 |
| Antigüedad de saldos | `AntiguedadSaldoView.fxml` | 14 |
| Estado de cuenta | `EstadoCuentaView.fxml` | 14 |
| Préstamos y cuotas | `PrestamosCuotasView.fxml` | 14 |
| Comprobantes por estado | `ComprobanteEstadoView.fxml` | 14 |
| Resumen de IVA | `ResumenIvaView.fxml` | 14 |
| Retenciones emitidas | `RetencionReporteView.fxml` | 14 |
| Exportación para contador (ATS) | `AnexoContadorView.fxml` | 14 |
| Historial de ventas | `HistorialVentaView.fxml` | 14 |
| Historial de proformas | `HistorialProformaView.fxml` | 14 |
| Historial de compras | `HistorialCompraView.fxml` | 14 |
| Compras por proveedor | `ComprasProveedorView.fxml` | 14 |
| Evolución de costos | `EvolucionCostosView.fxml` | 14 |
| Historial de productos | `HistorialProductoView.fxml` | 14 |
| Auditoría de acciones (dueño/administrador) | `AuditoriaView.fxml` | 14, 17 |
| Alertas | `AlertaView.fxml` | 16 |
| Mi Empresa | `EmpresaView.fxml` | 19 |
| Clientes | `ClienteView.fxml` | 11 |
| Proveedores | `ProveedorView.fxml` | 10 |
| Usuarios | `UsuariosView.fxml` | 17 |
| Roles y permisos | `GestionRolesView.fxml` | 17 |
| Códigos | `CodigoView.fxml` | 19 |
| Grupos | `GrupoView.fxml` | 19 |
| Marcas | `MarcaView.fxml` | 19 |
| Numeración | `NumeracionView.fxml` | 19 |
| Firma electrónica | `FirmaView.fxml` | 19 |
| Correo electrónico | `ConfiguracionEmailView.fxml` | 19 |
| Marca de agua PDF | `MarcaAguaView.fxml` | 19 |
| Respaldos | `BackupView.fxml` | 18 |
| Cola offline | `ColaOfflineView.fxml` | 18 |
| Apariencia | `AparienciaView.fxml` | 19 |
| Asistente IA | `ChatWidget.fxml` | 7 |
| Consumo de IA | `ConsumoIaView.fxml` | 21 |
| Análisis IA | `AnalisisIaView.fxml` | 15 |
| Activación de licencia | `LicenseActivatorView.fxml` | 21 |
| Vendedores | `VendedorView.fxml` | 11 |
| Términos y condiciones | `TerminosView.fxml` | 19 |

**Funciones sin pantalla propia (se demuestran desde otras vistas o con documentación):**
- Transferencias entre sucursales (API/servicio transaccional).
- Compatibilidad repuesto–vehículo y VIN (dentro de Inventario).
- API REST (`docs/API_REST.md`).
- Modo offline y sincronización (cola visible en `ColaOfflineView.fxml`).
- Cold standby y recuperación ante desastres (`docs/RECUPERACION_DR.md`).
- Accesos directos arrastrables y ventanas minimizadas (barra superior de `MainView.fxml`).

---

# Anexo B — Datos verificables y mensajes permitidos

**Datos del sistema que se pueden afirmar:**
- Aplicación de escritorio **Java 17/21 LTS + JavaFX 21**, base de datos **PostgreSQL 16+**.
- Facturación electrónica para **Ecuador**, IVA **15 %**, RIDE y clave de acceso.
- **Multi-sucursal** y **multi-usuario** con permisos granulares.
- **Modo offline** con cola local y sincronización automática.
- **Respaldos cifrados** con copia offsite y verificación.
- **IA** con proveedores Gemini/OpenAI y roles por licencia.
- **Versión 2.0** (ver pie de la aplicación: “© 2026 Vendex 2.0”).

**Mensajes que conviene evitar:**
- “100 % automático”, “cero errores” o “nunca falla”.
- “Garantiza más ventas” o “garantiza ganancias”.
- Cifras de clientes, ventas o ahorros sin datos reales del negocio.
- Comparaciones con competidores sin evidencia.

**Alternativa recomendada:**
> “Reduce el tiempo de facturación y evita perder comprobantes cuando el SRI falla” en lugar de “elimina todos los errores”.

---

# Anexo C — Checklist de producción

## Diapositivas
- [ ] Definir si el deck será 22 slides (completo) o 10 slides (express).
- [ ] Capturar las pantallas del Anexo A con datos demo.
- [ ] Revisar que no aparezcan datos reales de clientes.
- [ ] Añadir logo y colores de marca.
- [ ] Probar el deck en proyector y en pantalla 16:9.

## Video
- [ ] Base de datos demo cargada y verificada.
- [ ] Licencia con IA activa y roles configurados.
- [ ] Certificado de firma vigente.
- [ ] SMTP configurado o envío desactivado.
- [ ] Respaldos recientes antes de grabar.
- [ ] Grabar escenas por separado y editar.
- [ ] Subtítulos y versiones 16:9 y 9:16.

---

# Anexo D — Versión express de 10 slides

Para una reunión de 10–15 minutos:

1. Portada (slide 1)
2. El problema (slide 2)
3. La solución en cuatro pilares (slide 3)
4. Ventas y comprobantes (slide 5)
5. Facturación electrónica y SRI (slide 6)
6. Agente IA Vetxi (slide 7)
7. Inventario y ubicaciones (slides 8 y 9)
8. Reportería y alertas (slides 14 y 16)
9. Continuidad y seguridad (slide 18)
10. Cierre y valor por rol (slide 22)

---

## Referencias

- Catálogo técnico completo: [`FUNCIONALIDADES_VENDEX.md`](FUNCIONALIDADES_VENDEX.md)
- Documentación de API: [`docs/API_REST.md`](docs/API_REST.md)
- Offline y sincronización: [`docs/fase3_offline_sync.md`](docs/fase3_offline_sync.md)
- Licencias: [`docs/fase1_licencias.md`](docs/fase1_licencias.md)
- Contingencia SRI: [`docs/contingencia_sri.md`](docs/contingencia_sri.md)
- Respaldos y recuperación: [`docs/RECUPERACION_DR.md`](docs/RECUPERACION_DR.md)
- Cuotas de IA: [`docs/cuotas_ia.md`](docs/cuotas_ia.md)
- Compatibilidad de vehículos: [`docs/fase11_agente_rest_precios_compatibilidad.md`](docs/fase11_agente_rest_precios_compatibilidad.md)
