# VENDEX --- Plataforma web promocional y de registro

## Documento de análisis funcional y técnico

**Versión:** 0.2 --- Análisis actualizado (backend ASP.NET Core)\
**Fecha:** 26 de diciembre de 2026\
**Base de datos:** `dbVendex_promoWeb`\
**Arquitectura propuesta:** Monolito modular

------------------------------------------------------------------------

## 1. Propósito del proyecto

Construir una página web oficial para promocionar **VENDEX**, captar
empresas interesadas y permitir que una persona registre su empresa y
una cuenta de usuario para descargar un instalador de prueba del
sistema.

La web tendrá dos objetivos principales:

1.  **Marketing y conversión:** explicar qué es Vendex, mostrar sus
    beneficios y conseguir que las empresas soliciten probarlo.
2.  **Registro y distribución:** registrar los datos de la empresa y de
    su usuario administrador, habilitar la descarga del ejecutable y
    dejar trazabilidad de las pruebas.

La plataforma promocional será un sistema independiente de la aplicación
de escritorio Vendex. Compartirán conceptos de negocio y, cuando
corresponda, mecanismos de identificación/licenciamiento, pero no deben
compartir directamente la base de datos operativa de cada cliente.

## 2. Objetivos

-   Presentar Vendex como un ERP adaptable a distintos tipos de negocio,
    no limitado al sector automotriz.
-   Comunicar sus capacidades actuales: inventario, facturación
    electrónica y otras funciones que estén listas para demostración.
-   Explicar el valor diferencial del agente de IA **Vetxi** (nombre
    confirmado para el agente), sin anunciar funciones que todavía no
    estén disponibles.
-   Permitir que una empresa se registre desde la web.
-   Crear una cuenta de acceso asociada a esa empresa.
-   Validar el correo electrónico y proteger el proceso de registro.
-   Permitir la descarga controlada del instalador de prueba.
-   Registrar qué empresa descargó qué versión y cuándo.
-   Facilitar futuras acciones comerciales: contacto, seguimiento,
    activación de licencia y conversión a cliente.

## 3. Alcance funcional

### 3.1 Incluido en la primera versión

-   Página pública de inicio.
-   Secciones de características, beneficios, módulos y contacto.
-   Presentación de Vendex y Vetxi.
-   Llamados a la acción: **Solicitar una demostración** y **Probar
    Vendex**.
-   Formulario de registro de empresa y usuario administrador.
-   Verificación de correo electrónico.
-   Inicio y cierre de sesión.
-   Recuperación de contraseña.
-   Panel básico del usuario registrado.
-   Descarga del instalador habilitada para cuentas que cumplan las
    condiciones de prueba.
-   Registro de descargas.
-   Panel administrativo básico para consultar empresas, usuarios,
    registros y versiones publicadas.
-   Publicación y desactivación de versiones del instalador.

### 3.2 Fuera del alcance inicial

-   Convertir Vendex de escritorio en una aplicación web.
-   Administrar desde la web el inventario, las facturas o las
    operaciones diarias del cliente.
-   Sincronizar automáticamente la base de datos local de Vendex con la
    web.
-   Almacenar certificados electrónicos `.p12` de los clientes.
-   Cobros en línea o suscripciones automáticas.
-   Portal completo de soporte técnico.
-   Gestión avanzada de CRM o campañas de marketing.
-   Actualizador automático del programa de escritorio, salvo que se
    defina posteriormente.

Estos elementos podrán incorporarse en versiones futuras sin romper la
separación modular.

## 4. Propuesta tecnológica

  -----------------------------------------------------------------------
  Capa                    Tecnología propuesta    Responsabilidad
  ----------------------- ----------------------- -----------------------
  Frontend                React                   Sitio público,
                                                  formularios y paneles

  Backend                 ASP.NET Core (.NET)    API, reglas de negocio,
                                                  autenticación y módulos

  Base de datos           PostgreSQL              Datos de empresas,
                                                  usuarios, registros y
                                                  descargas

  Base de datos           `dbVendex_promoWeb`     Nombre de la base de
                                                  datos

  Arquitectura            Monolito modular        Un despliegue backend
                                                  con módulos separados

  Comunicación            API REST sobre HTTPS    Comunicación React ↔
                                                  backend

  Control de versiones    Git                     Historial y
                                                  colaboración

  Despliegue              Servidor Linux o        Publicación web y API
                          proveedor cloud         
  -----------------------------------------------------------------------

**Decisión confirmada:** el usuario confirmó React, ASP.NET Core y
PostgreSQL. El backend se implementará con ASP.NET Core sobre .NET y se
organizará como monolito modular, manteniendo una separación clara entre
módulos y aplicando la regla de dependencia de Clean Architecture.

El frontend React no debe conectarse directamente a PostgreSQL. Toda
operación debe pasar por el backend mediante API.

## 5. Arquitectura monolítica modular

La aplicación backend se desplegará como una sola unidad, pero su código
estará organizado en módulos con responsabilidades bien delimitadas.

No se recomienda iniciar con microservicios. Para esta primera etapa, un
monolito modular reduce la complejidad de infraestructura, despliegue,
monitoreo y mantenimiento.

### 5.1 Módulos propuestos

  ---------------------------------------------------------------------
  Módulo                             Responsabilidad
  ---------------------------------- ----------------------------------
  `identity`                         Registro, inicio de sesión,
                                     contraseñas, sesiones y
                                     recuperación

  `companies`                        Datos y estado de las empresas
                                     registradas

  `users`                            Usuarios, perfiles y relación con
                                     empresas

  `catalog`                          Información pública de Vendex,
                                     características y contenido
                                     administrable

  `downloads`                        Versiones, instaladores, permisos
                                     y registros de descarga

  `trials`                           Solicitudes y estado de las
                                     pruebas de Vendex

  `notifications`                    Correos de verificación,
                                     recuperación y comunicaciones

  `admin`                            Operaciones administrativas y
                                     gestión de usuarios internos

  `audit`                            Registro de acciones relevantes y
                                     eventos de seguridad

  `shared`                           Componentes comunes, errores,
                                     utilidades y configuración
                                     compartida
  ---------------------------------------------------------------------

Los módulos pueden comunicarse mediante servicios internos o interfaces.
Evitar que un módulo acceda directamente a las tablas internas de otro
módulo.

### 5.2 Estructura sugerida para ASP.NET Core

``` text
Vendex.PromoWeb
├── Program.cs
├── Shared
│   ├── Config
│   ├── Exceptions
│   ├── Security
│   └── Utils
├── Identity
│   ├── Domain
│   ├── Application
│   ├── Infrastructure
│   └── Api
├── Companies
├── Users
├── Catalog
├── Downloads
├── Trials
├── Notifications
├── Admin
└── Audit
```

Cada módulo tendrá sus propias entidades, casos de uso, puertos,
adaptadores, endpoints y DTO cuando corresponda. La capa `Domain` no
depende de ASP.NET Core ni de EF Core; `Application` define los casos de
uso y las interfaces que consume; `Infrastructure` implementa la
persistencia y los servicios externos; y `Api` expone los endpoints.
`Program.cs` actúa como composition root y registra las dependencias.

La estructura interna podrá simplificarse a carpetas dentro de un solo
proyecto o dividirse en proyectos de la solución según el tamaño del
módulo, siempre respetando la regla de dependencia (las dependencias
apuntan hacia adentro).

### 5.3 Estructura sugerida para React

``` text
src/
├── app/
│   ├── routes/
│   ├── providers/
│   └── config/
├── modules/
│   ├── auth/
│   ├── registration/
│   ├── landing/
│   ├── features/
│   ├── downloads/
│   ├── dashboard/
│   └── admin/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   └── styles/
└── assets/
```

El frontend se organizará por funcionalidades. Los componentes visuales
reutilizables estarán en `shared`.

## 6. Experiencia y páginas del sitio

### 6.1 Sitio público

**Inicio** - Propuesta de valor de Vendex. - Mensaje principal y llamada
a la acción. - Resumen de beneficios. - Presentación de funciones
principales. - Sección dedicada a Vetxi. - Botones para probar Vendex o
solicitar una demostración.

**Producto** - Inventario. - Facturación electrónica. - Proformas y
funciones comerciales disponibles. - Control de caja y reportes, si
están implementados y listos para demostración. - Funciones de Vetxi que
estén realmente operativas.

**Cómo funciona** - Registro de la empresa. - Descarga e instalación. -
Configuración inicial. - Acompañamiento o contacto para la prueba.

**Nosotros / Contacto** - Información comercial y canales oficiales. -
Formulario de contacto.

**Preguntas frecuentes** - Requisitos de instalación. - Qué incluye la
versión de prueba. - Qué sucede con los datos de la empresa. - Cómo
solicitar ayuda o una licencia.

### 6.2 Registro de empresa

El formulario debe separar claramente los datos de la empresa y los
datos del usuario administrador.

**Datos iniciales de la empresa (propuesta):** - RUC o identificación
tributaria. - Razón social. - Nombre comercial. - Tipo de actividad o
sector. - País. - Provincia y ciudad. - Dirección (opcional en el
registro inicial). - Teléfono de contacto. - Correo corporativo o de
contacto.

**Datos del usuario administrador:** - Nombres y apellidos. - Correo
electrónico de acceso. - Contraseña. - Confirmación de contraseña. -
Aceptación de términos y política de privacidad.

El correo del usuario será el identificador de acceso. La empresa podrá
tener más usuarios en una fase posterior.

**Validaciones:** - Campos obligatorios. - Formato del correo. -
Contraseña con requisitos mínimos de seguridad. - Confirmación de
contraseña. - Validación de duplicados según reglas definidas. -
Verificación del correo antes de habilitar la descarga. - Protección
contra bots y registros automatizados.

No se debe confiar únicamente en las validaciones del navegador: el
backend debe validar todos los datos.

### 6.3 Panel del usuario

Primera versión: - Datos básicos de su empresa. - Estado de la cuenta. -
Estado de la prueba. - Instrucciones de instalación. - Botón de descarga
si está autorizado. - Versión disponible y fecha de publicación. -
Historial de descargas. - Acceso a soporte o contacto.

### 6.4 Panel administrativo

Primera versión: - Listado y búsqueda de empresas. - Consulta de
usuarios asociados. - Estado de verificación del correo. - Estado de la
prueba. - Historial de descargas. - Publicar, activar o desactivar
versiones. - Consultar eventos de auditoría. - Suspender o habilitar
cuentas, con registro del motivo.

El panel administrativo debe estar protegido por roles. No debe existir
un registro público que permita crear usuarios administradores.

## 7. Flujo principal de registro y descarga

1.  El visitante entra al sitio oficial de Vendex.
2.  Revisa la información del producto.
3.  Selecciona **Probar Vendex**.
4.  Completa los datos de empresa y usuario.
5.  El backend valida la información y verifica duplicados.
6.  Se crea la empresa con estado `PENDING_VERIFICATION`.
7.  Se crea el usuario administrador asociado con estado pendiente.
8.  El sistema envía un correo con un enlace o código de verificación de
    un solo uso.
9.  El usuario verifica su correo.
10. La cuenta pasa a estado habilitado, sujeto a las reglas de prueba.
11. El usuario inicia sesión.
12. Accede al panel y descarga la versión autorizada.
13. El backend registra la descarga y la versión correspondiente.
14. El usuario instala Vendex y sigue las instrucciones de
    configuración.

**Importante:** descargar el instalador no debe equivaler
automáticamente a activar una licencia ilimitada. La política de prueba
y su validación dentro del programa de escritorio deben diseñarse por
separado.

## 8. Relación entre la web y Vendex de escritorio

La web promocional y Vendex de escritorio tienen responsabilidades
distintas:

-   La web gestiona empresas interesadas, cuentas, pruebas y
    distribución de instaladores.
-   Vendex de escritorio gestiona las operaciones del negocio del
    cliente.
-   La base `dbVendex_promoWeb` no debe convertirse en la base operativa
    de todos los clientes.
-   Cada instalación debe seguir utilizando el modelo de base de datos
    definido para Vendex (local o centralizado, según la modalidad
    contratada).

### 8.1 Identificación y activación de prueba

Se recomienda que la web genere una autorización o código de activación
de prueba asociado a: - Empresa. - Usuario o administrador
responsable. - Producto y edición. - Versión o canal de distribución, si
aplica. - Fecha de inicio y expiración. - Estado de la prueba. -
Identificador único de activación.

El ejecutable deberá validar esa autorización mediante un mecanismo
seguro. La estrategia exacta (validación en línea, licencia firmada con
periodo de gracia u otra alternativa) queda pendiente de diseño técnico.

No incluir secretos, claves privadas ni credenciales de base de datos
dentro del ejecutable.

### 8.2 Certificados electrónicos

Se mantiene la regla del producto: el certificado `.p12` que carga el
cliente se guarda localmente en su equipo y no se sube al servidor de
Vendex. La web promocional no debe solicitarlo ni almacenarlo.

### 8.3 Descarga del ejecutable

No guardar instaladores dentro de la base de datos como archivos
binarios. La base almacenará metadatos y una referencia al archivo.

El instalador puede alojarse en almacenamiento de objetos o en un
servidor de archivos con acceso controlado. El backend comprobará los
permisos y entregará una descarga o enlace temporal.

Registrar: - Empresa y usuario. - Versión descargada. - Fecha y hora. -
Resultado de la solicitud. - Identificador de la versión del instalador.

No exponer rutas internas permanentes de almacenamiento ni permitir que
un usuario descargue archivos arbitrarios.

## 9. Modelo de datos inicial --- PostgreSQL

Base de datos: `dbVendex_promoWeb`.

El siguiente modelo es conceptual. Los tipos, restricciones, índices y
nombres finales se definirán durante el diseño de base de datos.

### 9.1 Tablas propuestas

#### `companies`

-   `id` --- UUID, PK.
-   `tax_id` --- identificación tributaria (RUC, según país).
-   `legal_name` --- razón social.
-   `trade_name` --- nombre comercial.
-   `business_activity` --- actividad o sector.
-   `country`.
-   `province`.
-   `city`.
-   `address`.
-   `phone`.
-   `contact_email`.
-   `status` --- estado de la empresa.
-   `created_at`.
-   `updated_at`.

#### `users`

-   `id` --- UUID, PK.
-   `company_id` --- FK a `companies`.
-   `first_name`.
-   `last_name`.
-   `email` --- único normalizado.
-   `password_hash`.
-   `role` --- por ejemplo `COMPANY_ADMIN` o `COMPANY_USER`.
-   `status`.
-   `email_verified_at`.
-   `last_login_at`.
-   `created_at`.
-   `updated_at`.

#### `email_verification_tokens`

-   `id`.
-   `user_id`.
-   `token_hash`.
-   `expires_at`.
-   `used_at`.
-   `created_at`.

Guardar el hash del token, no el token en texto plano. Los tokens deben
ser aleatorios, de un solo uso y con vencimiento.

#### `password_reset_tokens`

-   `id`.
-   `user_id`.
-   `token_hash`.
-   `expires_at`.
-   `used_at`.
-   `created_at`.

#### `trial_requests`

-   `id`.
-   `company_id`.
-   `requested_by_user_id`.
-   `status`.
-   `requested_at`.
-   `approved_at`.
-   `starts_at`.
-   `expires_at`.
-   `notes` (uso interno, opcional).

#### `product_releases`

-   `id`.
-   `product_code`.
-   `version`.
-   `platform`.
-   `file_storage_key`.
-   `file_name`.
-   `file_size`.
-   `sha256_checksum`.
-   `release_notes`.
-   `is_active`.
-   `published_at`.
-   `created_at`.

#### `download_events`

-   `id`.
-   `company_id`.
-   `user_id`.
-   `product_release_id`.
-   `downloaded_at`.
-   `result`.
-   `request_id`.

#### `roles` y `permissions` (si se requiere RBAC configurable)

Permiten administrar roles y permisos sin depender únicamente de valores
fijos en el código. Para la primera versión puede bastar un conjunto
pequeño de roles bien definidos.

#### `admin_users` (alternativa)

Si se decide separar por completo las cuentas internas del equipo Vendex
de las cuentas de empresas, crear una tabla específica para
administradores internos. No mezclar usuarios de clientes con
administradores de la plataforma sin una política clara de roles y
autorización.

#### `audit_events`

-   `id`.
-   `actor_user_id` (nullable para eventos del sistema).
-   `event_type`.
-   `entity_type`.
-   `entity_id`.
-   `created_at`.
-   `metadata` (JSONB limitado a información no sensible).

### 9.2 Relaciones principales

-   Una empresa puede tener uno o varios usuarios.
-   Cada usuario pertenece a una empresa, salvo cuentas internas si se
    modelan separadamente.
-   Una empresa puede tener solicitudes de prueba a lo largo del tiempo,
    según la política comercial.
-   Una versión puede tener muchas descargas.
-   Cada descarga corresponde a un usuario, una empresa y una versión.
-   Un usuario puede tener varios tokens de verificación o recuperación
    a lo largo del tiempo, pero cada token es de un solo uso.

### 9.3 Reglas e índices

-   PK con UUID.
-   Índice único para correo normalizado.
-   Índice para identificación tributaria normalizada, sujeto a la
    política de duplicados.
-   FK con reglas explícitas de borrado.
-   Índices para `company_id`, estados, fechas y búsquedas
    administrativas.
-   Fechas almacenadas en UTC y convertidas a la zona horaria de
    presentación.
-   No guardar contraseñas en texto plano.
-   No guardar tokens de verificación o recuperación en texto plano.
-   Usar migraciones versionadas (por ejemplo, migraciones de EF Core).

**Decisión pendiente:** determinar si una misma identificación
tributaria puede tener más de una cuenta o si una empresa existente debe
recuperar acceso o solicitar que se agregue otro usuario. No bloquear
automáticamente un registro sin un flujo de recuperación o soporte.

## 10. Seguridad

La plataforma recibirá datos de empresas y credenciales; la seguridad
debe estar presente desde el inicio.

-   HTTPS obligatorio.
-   Contraseñas con algoritmo adaptativo seguro (Argon2id o BCrypt con
    parámetros adecuados).
-   Autenticación mediante sesión segura o tokens de acceso de corta
    duración con estrategia de renovación.
-   Cookies `HttpOnly`, `Secure` y `SameSite` si se utiliza
    autenticación basada en cookies.
-   Protección CSRF cuando corresponda.
-   CORS limitado a los dominios oficiales.
-   Validación y normalización en backend.
-   Consultas parametrizadas mediante ORM o repositorios seguros.
-   Rate limiting para login, registro, recuperación y verificación.
-   Protección anti-bots en formularios públicos.
-   Control de acceso por rol y por empresa (un usuario solo consulta
    los datos de su empresa).
-   Secretos y credenciales fuera del repositorio.
-   Auditoría de accesos y operaciones administrativas.
-   No registrar contraseñas, tokens, certificados ni datos sensibles en
    logs.
-   Copias de seguridad y pruebas de restauración.
-   Política de retención y eliminación de datos.
-   Actualización de dependencias y análisis de vulnerabilidades.
-   Descargas verificables mediante checksum SHA-256 y publicación
    controlada.

Para evitar acceso horizontal indebido, el backend debe obtener la
empresa autorizada desde la identidad autenticada y no confiar en un
`company_id` enviado libremente por React.

## 11. API REST inicial

Rutas orientativas; se ajustarán al diseño final.

### Públicas

-   `GET /api/public/product`
-   `GET /api/public/features`
-   `POST /api/public/contact`
-   `POST /api/auth/register`
-   `POST /api/auth/verify-email`
-   `POST /api/auth/login`
-   `POST /api/auth/forgot-password`
-   `POST /api/auth/reset-password`

### Usuario autenticado

-   `GET /api/me`
-   `GET /api/me/company`
-   `GET /api/me/trial`
-   `GET /api/me/downloads`
-   `POST /api/me/trial-requests`
-   `GET /api/downloads/available`
-   `POST /api/downloads/{releaseId}/request`

### Administración

-   `GET /api/admin/companies`
-   `GET /api/admin/companies/{id}`
-   `PATCH /api/admin/companies/{id}/status`
-   `GET /api/admin/trials`
-   `PATCH /api/admin/trials/{id}`
-   `POST /api/admin/releases`
-   `PATCH /api/admin/releases/{id}`
-   `GET /api/admin/download-events`
-   `GET /api/admin/audit-events`

Los endpoints administrativos requerirán autenticación y permisos
específicos. Los endpoints de descarga comprobarán la autorización en el
backend.

## 12. Estados sugeridos

### Empresa

-   `PENDING_VERIFICATION`
-   `ACTIVE`
-   `SUSPENDED`
-   `INACTIVE`

### Usuario

-   `PENDING_VERIFICATION`
-   `ACTIVE`
-   `LOCKED`
-   `DISABLED`

### Solicitud / prueba

-   `REQUESTED`
-   `APPROVED`
-   `ACTIVE`
-   `EXPIRED`
-   `REJECTED`
-   `CANCELLED`

Los estados finales y sus transiciones deben implementarse como reglas
explícitas, no como cambios arbitrarios desde el frontend.

## 13. Diseño visual y comunicación de marca

La web debe transmitir una imagen moderna, profesional y confiable.

Mensajes de marca a conservar: - **VENDEX** como producto principal. -
**«El que se anticipa a tu negocio»** como lema de marca. - **Vetxi**
como agente de IA integrado en la propuesta de valor. - La frase de
campaña puede evolucionar alrededor de: **«Vendex 2.0, potenciado con un
agente de IA, será tu mejor aliado»**.

Criterios de contenido: - No limitar Vendex a repuestos automotrices. -
Hablar de inventario, facturación y gestión para diferentes tipos de
negocio. - Diferenciar claramente funciones disponibles, funciones en
desarrollo y funciones futuras. - Mostrar beneficios concretos, no solo
una lista técnica. - Incluir capturas reales del sistema cuando estén
disponibles. - No usar imágenes de productos individuales como recurso
central si no aportan al mensaje. - Mantener coherencia visual con el
logo y la identidad de Vendex.

## 14. Despliegue y ambientes

Se recomienda separar ambientes: - **Desarrollo:** trabajo local. -
**Pruebas/Staging:** validar cambios antes de publicar. -
**Producción:** sitio público y API.

Elementos de producción: - Dominio oficial y certificado TLS. - Frontend
React servido mediante Nginx o plataforma equivalente. - Backend
ASP.NET Core desplegado como servicio. - PostgreSQL con acceso privado, no
expuesto directamente a Internet. - Almacenamiento de instaladores
separado de la base de datos. - Servicio SMTP o proveedor de correo
transaccional. - Logs, métricas y alertas. - Copias de seguridad
automatizadas. - Variables y secretos por ambiente.

El despliegue puede comenzar en un único servidor bien configurado,
siempre que los servicios estén aislados lógicamente y se mantengan
respaldos. La arquitectura no debe obligar a desplegar microservicios.

## 15. Pruebas necesarias

### Registro y autenticación

-   Registro válido.
-   Correo duplicado.
-   Identificación tributaria duplicada según política.
-   Correo de verificación vencido o reutilizado.
-   Contraseña incorrecta.
-   Recuperación de contraseña.
-   Cuenta bloqueada o suspendida.

### Aislamiento de empresas

-   Un usuario no puede consultar otra empresa cambiando
    identificadores.
-   Un usuario no puede ver descargas de otra empresa.
-   Los endpoints administrativos no son accesibles para usuarios
    normales.

### Descargas

-   Usuario no verificado no puede descargar.
-   Usuario sin prueba autorizada no puede descargar, según la política
    elegida.
-   Versión inactiva no aparece como disponible.
-   Descarga registra usuario, empresa y versión.
-   Checksum del instalador coincide con el publicado.

### Operación

-   Restauración de backup.
-   Manejo de caída del servicio de correo.
-   Manejo de indisponibilidad de almacenamiento.
-   Pruebas de carga básicas en registro e inicio de sesión.

## 16. Fases de desarrollo propuestas

### Fase 1 --- Definición

-   Backend confirmado: ASP.NET Core.
-   Definir la política de prueba.
-   Definir los datos obligatorios del registro.
-   Definir reglas de duplicidad de empresa.
-   Definir el mecanismo de activación del escritorio.
-   Aprobar diseño de páginas y marca.

### Fase 2 --- Base técnica

-   Crear repositorios frontend y backend.
-   Configurar PostgreSQL `dbVendex_promoWeb`.
-   Crear estructura modular.
-   Configurar migraciones.
-   Configurar ambientes y variables.
-   Implementar manejo global de errores y logs.

### Fase 3 --- Sitio público

-   Landing page.
-   Secciones de producto, características, Vetxi y contacto.
-   Diseño responsive y SEO básico.

### Fase 4 --- Cuentas y empresas

-   Registro.
-   Verificación de correo.
-   Login y logout.
-   Recuperación de contraseña.
-   Panel de usuario.

### Fase 5 --- Pruebas y descargas

-   Gestión de solicitudes de prueba.
-   Administración de versiones.
-   Almacenamiento seguro del instalador.
-   Autorización y trazabilidad de descargas.
-   Integración del mecanismo de prueba con Vendex de escritorio.

### Fase 6 --- Administración y publicación

-   Panel administrativo.
-   Auditoría.
-   Pruebas de seguridad.
-   Backups y monitoreo.
-   Publicación en producción.

## 17. Decisiones que debemos cerrar antes de programar

**Decisiones ya tomadas:**

-   **Frontend:** React.
-   **Backend:** ASP.NET Core (.NET).
-   **Base de datos:** PostgreSQL (`dbVendex_promoWeb`).
-   **Arquitectura:** monolito modular, con la regla de dependencia de
    Clean Architecture.

Estas son las decisiones que aún afectan el diseño y deben cerrarse
antes de programar:

1.  **Tipo de prueba:** ¿la descarga será inmediata después de verificar
    el correo o la empresa deberá esperar aprobación?
2.  **Duración:** ¿cuántos días durará la prueba? ¿Habrá límites de
    funciones, usuarios o datos?
3.  **Activación:** ¿Vendex debe conectarse a Internet al iniciar por
    primera vez para validar la prueba? ¿Qué comportamiento tendrá si
    luego se queda sin conexión?
4.  **Identificación de empresa:** ¿se exigirá RUC ecuatoriano desde el
    primer registro o se aceptarán empresas de otros países?
5.  **Duplicados:** ¿un RUC podrá tener varios usuarios o una sola
    cuenta administradora inicial?
6.  **Datos del formulario:** ¿qué datos serán obligatorios y cuáles
    opcionales?
7.  **Instalador:** ¿Windows solamente en la primera versión? ¿Dónde se
    alojará el ejecutable?
8.  **Correo:** definir proveedor SMTP/transaccional y dirección
    remitente oficial.
9.  **Administración:** definir quién podrá aprobar pruebas y publicar
    instaladores.
10. **Contacto comercial:** definir si habrá formulario, WhatsApp,
    correo o agenda de demostración.
11. **Privacidad:** aprobar términos, política de privacidad y
    consentimiento para comunicaciones comerciales conforme a la
    normativa aplicable en Ecuador.

## 18. Recomendación de diseño

Para evitar rehacer el sistema, conviene separar tres conceptos desde el
comienzo:

-   **Cuenta:** quién puede iniciar sesión.
-   **Empresa:** a qué negocio pertenece esa cuenta.
-   **Prueba/licencia:** qué producto puede utilizar esa empresa y bajo
    qué condiciones.

La descarga es un cuarto concepto: representa la entrega de un
instalador, no el derecho de uso por sí sola.

Esta separación permitirá que más adelante Vendex incorpore múltiples
usuarios por empresa, nuevas versiones, planes comerciales, licencias
locales o centralizadas y procesos de activación sin convertir la web
promocional en el ERP.

------------------------------------------------------------------------

## 19. Criterio de aceptación de la primera versión

La primera versión se considerará funcional cuando:

1.  Un visitante pueda conocer Vendex desde la web.
2.  Una empresa pueda registrarse con un usuario administrador.
3.  El correo pueda verificarse de forma segura.
4.  El usuario pueda iniciar sesión y consultar el estado de su prueba.
5.  La plataforma pueda autorizar o denegar una descarga según reglas
    configuradas.
6.  El usuario autorizado pueda descargar el instalador correcto.
7.  La descarga quede registrada.
8.  Un administrador pueda consultar empresas, pruebas y descargas, y
    publicar una nueva versión.
9.  Los datos de una empresa estén aislados de los de las demás.
10. El certificado `.p12` del cliente nunca sea solicitado ni enviado a
    la plataforma web.

**Estado del documento:** propuesta actualizada para revisión. No
iniciar la implementación hasta cerrar las decisiones críticas
pendientes de la sección 17.
