import sistemaClaro from '../../assets/capturas/sistema-claro.webp'
import sistemaCyberpunk from '../../assets/capturas/sistema-cyberpunk.webp'
import sistemaPink from '../../assets/capturas/sistema-pink-blossom.webp'
import sistemaNature from '../../assets/capturas/sistema-nature-breeze.webp'
import sistemaFacturacion from '../../assets/capturas/sistema-facturacion.webp'
import sistemaInventario from '../../assets/capturas/sistema-inventario.webp'
import sistemaCaja from '../../assets/capturas/sistema-caja.webp'
import sistemaReporteria from '../../assets/capturas/sistema-reporteria.webp'
import sistemaLogin from '../../assets/capturas/sistema-login.webp'
import temaCyberpunkFacturacion from '../../assets/capturas/tema-cyberpunk-facturacion.webp'
import temaCyberpunkInventario from '../../assets/capturas/tema-cyberpunk-inventario.webp'
import temaCyberpunkCaja from '../../assets/capturas/tema-cyberpunk-caja.webp'
import temaPinkBlossomFacturacion from '../../assets/capturas/tema-pink-blossom-facturacion.webp'
import temaPinkBlossomInventario from '../../assets/capturas/tema-pink-blossom-inventario.webp'
import temaPinkBlossomCaja from '../../assets/capturas/tema-pink-blossom-caja.webp'
import temaNatureBreezeFacturacion from '../../assets/capturas/tema-nature-breeze-facturacion.webp'
import temaNatureBreezeInventario from '../../assets/capturas/tema-nature-breeze-inventario.webp'
import temaNatureBreezeCaja from '../../assets/capturas/tema-nature-breeze-caja.webp'
import temaCyberpunkReporteria from '../../assets/capturas/tema-cyberpunk-reporteria.webp'
import temaPinkBlossomReporteria from '../../assets/capturas/tema-pink-blossom-reporteria.webp'
import temaNatureBreezeReporteria from '../../assets/capturas/tema-nature-breeze-reporteria.webp'

export type ContactInterest = 'trial' | 'demo' | 'info'

export interface NavLinkItem {
  label: string
  href: string
}

export const navItems: NavLinkItem[] = [
  { label: 'Producto', href: '#producto' },
  { label: 'Sistema', href: '#sistema' },
  { label: 'Vetxi', href: '#vetxi' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
]

export interface ProofPoint {
  value: string
  label: string
}

export const proofPoints: ProofPoint[] = [
  { value: 'Factura en segundos', label: 'IVA 15 % y RIDE automáticos.' },
  { value: 'Hasta 24 h', label: 'De reintentos automáticos al SRI.' },
  { value: 'Por sucursal', label: 'Stock, ubicaciones y transferencias.' },
  { value: 'AES-256', label: 'Respaldos cifrados con copia offsite.' },
]

export interface ProblemItem {
  title: string
  body: string
}

export const problems: ProblemItem[] = [
  {
    title: 'La fila no espera al SRI.',
    body: 'Firmar, generar el RIDE y enviar cada comprobante no debería frenar el mostrador. Si el SRI falla, el negocio igual tiene que vender.',
  },
  {
    title: 'El stock no vive en la memoria.',
    body: 'Saber qué repuesto hay, en qué sucursal y en qué perchero evita ventas perdidas, compras duplicadas y clientes que se van con las manos vacías.',
  },
  {
    title: 'Decidir no es adivinar.',
    body: 'Ventas, márgenes, cartera, caja e IVA en reportes claros permiten reponer a tiempo y cobrar sin perseguir cuadernos.',
  },
]

export interface DemoRow {
  label: string
  value: string
}

export interface VetxiDemoEntry {
  id: string
  shortLabel: string
  question: string
  answer: string
  rows: DemoRow[]
  footnote: string
}

export const vetxiDemoEntries: VetxiDemoEntry[] = [
  {
    id: 'stock',
    shortLabel: 'Consultar stock',
    question: '¿Tienen amortiguadores para una Hilux 2020?',
    answer:
      'Sí. Hay 6 unidades del amortiguador delantero en la matriz y 2 en la sucursal Norte.',
    rows: [
      { label: 'Stock matriz', value: '6 unidades' },
      { label: 'Stock Norte', value: '2 unidades' },
      { label: 'Precio sin IVA', value: '$84,50' },
      { label: 'Margen', value: '28 %' },
    ],
    footnote: 'Datos de ejemplo para la demostración.',
  },
  {
    id: 'cartera',
    shortLabel: 'Revisar cartera',
    question: '¿Cuánto debe Juan Pérez?',
    answer:
      'Juan Pérez mantiene dos facturas abiertas por un saldo de $412,60.',
    rows: [
      { label: 'Saldo pendiente', value: '$412,60' },
      { label: 'Facturas abiertas', value: '2' },
      { label: 'Próximo vencimiento', value: 'En 3 días' },
      { label: 'Línea de crédito', value: 'Al día' },
    ],
    footnote: 'Datos de ejemplo para la demostración.',
  },
  {
    id: 'cross-sell',
    shortLabel: 'Preparar venta cruzada',
    question: '¿Qué le vendo a este cliente?',
    answer:
      'Compró filtros y aceite en sus últimas tres visitas. Sugerencia con evidencia probable: filtro de aire para Hilux 2020.',
    rows: [
      { label: 'Evidencia', value: 'Probable' },
      { label: 'Sugerencia', value: 'Filtro de aire' },
      { label: 'Compatibilidad', value: 'Hilux 2020' },
      { label: 'Stock', value: '4 unidades' },
    ],
    footnote: 'Datos de ejemplo para la demostración.',
  },
]

export interface ProductFeature {
  title: string
  detail: string
}

export interface ModuleCallout {
  label: string
  value: string
  note: string
}

export interface ProductModule {
  id: string
  name: string
  headline: string
  summary: string
  features: ProductFeature[]
  callout: ModuleCallout
}

export const productModules: ProductModule[] = [
  {
    id: 'comprobantes',
    name: 'Comprobantes',
    headline: 'Del presupuesto al comprobante autorizado.',
    summary:
      'Todo el ciclo comercial vive en un mismo lugar: cotizas, facturas, corriges y envías al SRI sin cambiar de pantalla.',
    features: [
      {
        title: 'Factura de venta',
        detail: 'Precio sin IVA e IVA 15 % calculado automáticamente.',
      },
      {
        title: 'Proformas y notas de venta',
        detail: 'Cotiza antes de cerrar la venta y conviértela en comprobante.',
      },
      {
        title: 'Notas de crédito y débito',
        detail: 'Vinculadas a la factura de origen para devoluciones y ajustes.',
      },
      {
        title: 'Guías de remisión y retenciones',
        detail: 'Destinatario, transporte y detalle de mercadería; sustento tributario.',
      },
      {
        title: 'Firma, RIDE y clave de acceso',
        detail: 'Se generan automáticamente al emitir el comprobante.',
      },
      {
        title: 'Seguimiento SRI y contingencia',
        detail: 'PDF provisional, cola persistente y reintentos sin bloquear la venta.',
      },
    ],
    callout: {
      label: 'Seguimiento SRI',
      value: 'PENDIENTE → AUTORIZADO',
      note: 'Si el SRI rechaza, avisa. Si el servicio se cae, reintenta solo.',
    },
  },
  {
    id: 'inventario',
    name: 'Inventario',
    headline: 'Qué hay, en qué sucursal y en qué perchero.',
    summary:
      'Existencias en tiempo real, bodega organizada y compras que actualizan stock y costos sin doble digitación.',
    features: [
      {
        title: 'Stock por sucursal',
        detail: 'Descuento automático al vender y transferencias entre sucursales.',
      },
      {
        title: 'Producto temporal',
        detail: 'Crea un repuesto nuevo y véndelo en el mismo acto.',
      },
      {
        title: 'Compras y proveedores',
        detail: 'Ingreso por factura de proveedor o por producto, con rechazo de duplicados.',
      },
      {
        title: 'Ubicaciones y etiquetas',
        detail: 'Percheros, secciones y lugares con código legible; etiquetas con código de barras.',
      },
      {
        title: 'Stock negativo visible',
        detail: 'Una señal de negocio para detectar faltantes y reponer a tiempo.',
      },
      {
        title: 'Vehículos y compatibilidad',
        detail: 'Catálogo de vehículos, búsqueda por VIN y compatibilidad documentada.',
      },
    ],
    callout: {
      label: 'Ubicación',
      value: 'PERCHERO-B-1',
      note: 'Asigna cada producto a un lugar y consulta dónde está.',
    },
  },
  {
    id: 'credito',
    name: 'Crédito y caja',
    headline: 'Cobrar y pagar con orden, sin cuadernos paralelos.',
    summary:
      'Cartera de clientes y proveedores, préstamos y caja diaria con arqueo para cerrar el día con números claros.',
    features: [
      {
        title: 'Cuentas por cobrar',
        detail: 'Saldo por cliente: facturas pendientes menos adelantos.',
      },
      {
        title: 'Cuentas por pagar',
        detail: 'Obligaciones con proveedores, adelantos y vencimientos.',
      },
      {
        title: 'Préstamos y cuotas',
        detail: 'Cuotas, abonos desde caja y metas de venta.',
      },
      {
        title: 'Caja diaria',
        detail: 'Apertura, movimientos, cierre y arqueo con historial.',
      },
      {
        title: 'Alertas de cobro',
        detail: 'Cuentas vencidas, cuotas por vencer y metas no alcanzadas.',
      },
    ],
    callout: {
      label: 'Cierre de caja',
      value: 'Apertura → movimientos → arqueo',
      note: 'El día queda cuadrado y listo para respaldar.',
    },
  },
  {
    id: 'reporteria',
    name: 'Reportería',
    headline: 'La información del negocio, a un clic.',
    summary:
      'Dashboards y reportes por categoría, con filtros por período y sucursal, listos para exportar a Excel o PDF.',
    features: [
      {
        title: 'Centro de reportes',
        detail: 'Dashboards, ventas, compras, inventario, finanzas, SRI y auditoría.',
      },
      {
        title: 'Ventas y márgenes',
        detail: 'Por producto, marca, grupo, cliente y vendedor; utilidad y margen.',
      },
      {
        title: 'Inventario',
        detail: 'Kardex, stock valorizado, reposición sugerida, sin rotación y clasificación ABC.',
      },
      {
        title: 'Financiero y tributario',
        detail: 'Flujo de caja, antigüedad de saldos, resumen de IVA y retenciones.',
      },
      {
        title: 'Exportación para contador',
        detail: 'Excel, PDF y ATS con encabezado, logo y marca de agua.',
      },
    ],
    callout: {
      label: 'Exportación',
      value: 'Excel · PDF · ATS',
      note: 'Reportes de solo lectura con acceso según los permisos del rol.',
    },
  },
  {
    id: 'continuidad',
    name: 'Continuidad',
    headline: 'El negocio no se detiene cuando falla internet.',
    summary:
      'Operación offline, sincronización automática, respaldos cifrados y permisos granulares para trabajar tranquilo.',
    features: [
      {
        title: 'Modo offline',
        detail: 'Cola local de operaciones y reserva de secuencias para seguir facturando.',
      },
      {
        title: 'Sincronización automática',
        detail: 'Al reconectar, sincroniza lo pendiente y resuelve conflictos.',
      },
      {
        title: 'Respaldos cifrados',
        detail: 'AES-256, copia offsite y verificación de restauración.',
      },
      {
        title: 'Usuarios, roles y permisos',
        detail: 'Acceso granular por módulo y acción para cada persona.',
      },
      {
        title: 'Auditoría y API REST',
        detail: 'Registro de acciones y denegaciones; integración con otros sistemas.',
      },
    ],
    callout: {
      label: 'Sin conexión',
      value: 'Cola local activa',
      note: 'Cuando vuelve internet, Vendex sincroniza lo pendiente.',
    },
  },
]

export interface ThemePreview {
  id: string
  label: string
  description: string
  image: string
  alt: string
}

export const themePreviews: ThemePreview[] = [
  {
    id: 'claro',
    label: 'Claro',
    description:
      'La paleta clara y cálida de Vendex para el día a día en el mostrador.',
    image: sistemaClaro,
    alt: 'Dashboard principal de Vendex 2.0 con el tema Claro: indicadores de ventas, gráfico de los últimos 30 días y estadísticas de ventas.',
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    description: 'Fondo oscuro y acentos neón para quien prefiere alto contraste.',
    image: sistemaCyberpunk,
    alt: 'Dashboard principal de Vendex 2.0 con el tema Cyberpunk: fondo oscuro, indicadores de ventas, gráfico de los últimos 30 días y estadísticas de ventas.',
  },
  {
    id: 'pink-blossom',
    label: 'Pink Blossom',
    description: 'Tonos rosados y suaves para un dashboard distinto.',
    image: sistemaPink,
    alt: 'Dashboard principal de Vendex 2.0 con el tema Pink Blossom: fondo rosado, indicadores de ventas, gráfico de los últimos 30 días y estadísticas de ventas.',
  },
  {
    id: 'nature-breeze',
    label: 'Nature Breeze',
    description: 'Verdes suaves inspirados en tonos naturales.',
    image: sistemaNature,
    alt: 'Dashboard principal de Vendex 2.0 con el tema Nature Breeze: fondo verde claro, indicadores de ventas, gráfico de los últimos 30 días y estadísticas de ventas.',
  },
]

export interface AppScreenPreview {
  id: string
  title: string
  body: string
  image: string
  alt: string
  portrait?: boolean
}

export interface ThemeGallery {
  id: string
  label: string
  preview: ThemePreview
  modules: {
    facturacion: string
    inventario: string
    caja: string
    reporteria: string
  }
}

export const themeGalleries: ThemeGallery[] = [
  {
    id: 'claro',
    label: 'Claro',
    preview: themePreviews[0],
    modules: {
      facturacion: sistemaFacturacion,
      inventario: sistemaInventario,
      caja: sistemaCaja,
      reporteria: sistemaReporteria,
    },
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    preview: themePreviews[1],
    modules: {
      facturacion: temaCyberpunkFacturacion,
      inventario: temaCyberpunkInventario,
      caja: temaCyberpunkCaja,
      reporteria: temaCyberpunkReporteria,
    },
  },
  {
    id: 'pink-blossom',
    label: 'Pink Blossom',
    preview: themePreviews[2],
    modules: {
      facturacion: temaPinkBlossomFacturacion,
      inventario: temaPinkBlossomInventario,
      caja: temaPinkBlossomCaja,
      reporteria: temaPinkBlossomReporteria,
    },
  },
  {
    id: 'nature-breeze',
    label: 'Nature Breeze',
    preview: themePreviews[3],
    modules: {
      facturacion: temaNatureBreezeFacturacion,
      inventario: temaNatureBreezeInventario,
      caja: temaNatureBreezeCaja,
      reporteria: temaNatureBreezeReporteria,
    },
  },
]

export const appScreens: AppScreenPreview[] = [
  {
    id: 'facturacion',
    title: 'Facturación electrónica',
    body: 'Cliente, inventario disponible, detalle de ítems y generación de la factura electrónica en una sola ventana.',
    image: sistemaFacturacion,
    alt: 'Ventana de factura de venta de Vendex 2.0 con el inventario disponible y el botón para generar la factura electrónica.',
  },
  {
    id: 'inventario',
    title: 'Inventario por ubicación',
    body: 'Stock, costos, precios, proveedor y ubicaciones como A-1-7 en una tabla de trabajo.',
    image: sistemaInventario,
    alt: 'Ventana de gestión de inventario de Vendex 2.0 con códigos, costos, stock, ubicaciones y precios.',
  },
  {
    id: 'caja',
    title: 'Control de caja',
    body: 'Monto inicial, ingresos, egresos, neto esperado, movimientos e historial de sesiones.',
    image: sistemaCaja,
    alt: 'Ventana de caja de Vendex 2.0 con monto inicial, ingresos, egresos, neto esperado y movimientos de la sesión.',
  },
  {
    id: 'reporteria',
    title: 'Reportería y análisis',
    body: 'Centro de reportes con accesos directos a ventas, inventario, finanzas y reportes favoritos.',
    image: sistemaReporteria,
    alt: 'Centro de reportes de Vendex 2.0 con accesos a reportes de ventas, inventario, finanzas y productos.',
  },
  {
    id: 'login',
    title: 'Acceso al sistema',
    body: 'Inicio de sesión con usuario y contraseña para entrar a Vendex 2.0.',
    image: sistemaLogin,
    alt: 'Ventana de inicio de sesión de Vendex 2.0 con los campos de usuario y contraseña y el botón Ingresar.',
    portrait: true,
  },
]

export interface SriStep {
  title: string
  body: string
}

export const sriSteps: SriStep[] = [
  {
    title: 'Se firma y se encola',
    body: 'Cada factura genera su PDF provisional y entra a una cola persistente.',
  },
  {
    title: 'Se reintenta solo',
    body: 'Vendex reintenta a los 2 minutos, 15 minutos y 1 hora, hasta por 24 horas.',
  },
  {
    title: 'El estado es claro',
    body: 'Un rechazo pide corrección; una caída del servicio se reintenta sin intervención.',
  },
  {
    title: 'Contingencia activa',
    body: 'Si la caída se prolonga, el mostrador sigue emitiendo notas y guías.',
  },
]

export interface VetxiPoint {
  title: string
  body: string
}

export const vetxiPoints: VetxiPoint[] = [
  {
    title: 'Responde con datos reales',
    body: 'Stock, precio, margen, deuda y última compra: consulta el ERP con herramientas de solo lectura.',
  },
  {
    title: 'Sugiere con evidencia',
    body: 'La venta cruzada indica si es confirmada, probable o una asociación, en lugar de inventar compatibilidades.',
  },
  {
    title: 'Verifica antes de emitir',
    body: 'Revisa cliente, líneas, precios y stock antes de guardar una factura.',
  },
  {
    title: 'Se adapta a tu operación',
    body: 'Roles de IA para ventas, inventario y finanzas. Si no puede responder, degrada a la búsqueda local.',
  },
]

export interface HeroVetxiSuggestion {
  id: string
  topic: string
  text: string
}

export const heroVetxiSuggestions: HeroVetxiSuggestion[] = [
  {
    id: 'stock',
    topic: 'Inventario',
    text: 'Revisa el stock de tus productos más vendidos: reponer a tiempo evita perder ventas en mostrador.',
  },
  {
    id: 'margen',
    topic: 'Rentabilidad',
    text: 'Compara el margen por producto cada semana: hay ítems que venden mucho y dejan poco.',
  },
  {
    id: 'sri',
    topic: 'Facturación',
    text: 'Deja que Vendex reintente las facturas pendientes del SRI: un comprobante en cola no debe frenar tu caja.',
  },
  {
    id: 'cartera',
    topic: 'Cartera',
    text: 'Envía recordatorios a clientes con saldo vencido; recuperar cartera mejora tu liquidez sin esperar el cierre del mes.',
  },
  {
    id: 'sucursales',
    topic: 'Ventas',
    text: 'Mira las ventas por sucursal: el mismo producto no rinde igual en todas y conviene mover stock.',
  },
  {
    id: 'caja',
    topic: 'Caja',
    text: 'Cierra la caja a diario y revisa ingresos y egresos: detectar diferencias a tiempo evita sorpresas.',
  },
]

export interface EvidenceLevel {
  level: string
  description: string
  strength: number
}

export const evidenceLevels: EvidenceLevel[] = [
  {
    level: 'Confirmada',
    description:
      'El repuesto corresponde al vehículo según la compatibilidad documentada.',
    strength: 3,
  },
  {
    level: 'Probable',
    description:
      'El historial del cliente y las ventas recientes respaldan la sugerencia.',
    strength: 2,
  },
  {
    level: 'Asociación',
    description:
      'Otros productos suelen comprarse juntos, sin garantía de compatibilidad.',
    strength: 1,
  },
]

export interface RoleOutcome {
  role: string
  outcome: string
}

export const roleOutcomes: RoleOutcome[] = [
  {
    role: 'Dueño',
    outcome: 'Ve ventas, márgenes, stock y deudas sin pedir reportes.',
  },
  {
    role: 'Cajero',
    outcome: 'Factura en segundos y no espera al SRI.',
  },
  {
    role: 'Bodeguero',
    outcome: 'Sabe qué hay, dónde está y qué reponer.',
  },
  {
    role: 'Contador',
    outcome: 'Comprobantes autorizados, RIDE y respaldos en orden.',
  },
]

export interface ProcessStep {
  title: string
  body: string
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Registra tu empresa',
    body: 'Crea la cuenta de tu negocio y la del usuario administrador.',
  },
  {
    title: 'Verifica tu correo',
    body: 'Confirma tu dirección para habilitar la cuenta.',
  },
  {
    title: 'Descarga Vendex',
    body: 'Cuando tu prueba esté autorizada, descarga el instalador desde tu panel.',
  },
  {
    title: 'Instala y configura',
    body: 'Carga tus datos, firma electrónica y numeración; te acompañamos en el arranque.',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: '¿Vendex sirve solo para repuesteras?',
    answer:
      'Vendex está pensado para negocios de mostrador con inventario y ventas, como repuesteras y comercios que necesitan facturar. Su estructura por sucursales, productos y comprobantes se adapta a distintos surtidos y giros de negocio.',
  },
  {
    question: '¿Necesito internet todo el tiempo?',
    answer:
      'No. Vendex puede operar en modo offline con una cola local de operaciones y sincroniza automáticamente cuando vuelve la conexión.',
  },
  {
    question: '¿Qué incluye la versión de prueba?',
    answer:
      'Acceso a Vendex 2.0 con las funciones habilitadas según las condiciones de la prueba. La duración y el alcance se confirman al coordinar tu solicitud.',
  },
  {
    question: '¿Dónde se guardan mis datos y mi certificado .p12?',
    answer:
      'Los datos operativos viven en la base de datos de tu Vendex y el certificado de firma electrónica se guarda en tu equipo. La web promocional no solicita ni almacena tu archivo .p12.',
  },
  {
    question: '¿Qué necesito para instalarlo?',
    answer:
      'Vendex es una aplicación de escritorio. Al coordinar la prueba te indicamos los requisitos según la modalidad local o centralizada que elijas.',
  },
  {
    question: '¿Cómo pido una demostración o una licencia?',
    answer:
      'Usa el formulario de contacto de esta página: cuéntanos de tu empresa y te escribimos para coordinar la demostración o los siguientes pasos.',
  },
]

export interface InterestRequest {
  value: ContactInterest
  nonce: number
}

export const interestLabels: Record<ContactInterest, string> = {
  trial: 'Quiero probar Vendex',
  demo: 'Quiero una demostración',
  info: 'Tengo otra consulta',
}
