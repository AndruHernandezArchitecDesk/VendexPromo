import { VetxiMark } from '../../../shared/components/BrandMarks'
import { CheckIcon } from '../../../shared/components/Icons'
import facturaRide from '../../../assets/capturas/factura-ride.webp'

interface HeroProps {
  onRequestDemo: () => void
  onRequestTrial: () => void
}

export function Hero({ onRequestDemo, onRequestTrial }: HeroProps) {
  return (
    <section id="inicio" className="hero on-dark">
      <div className="hero__mesh" aria-hidden="true">
        <span className="hero__blob hero__blob--blue-a" />
        <span className="hero__blob hero__blob--orange-a" />
        <span className="hero__blob hero__blob--blue-b" />
        <span className="hero__blob hero__blob--orange-b" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">Más que un ERP, un aliado inteligente.</h1>
          <p className="hero__lede">
            Vendex 2.0 es el ERP de mostrador que factura al SRI, controla tu
            inventario por sucursal y te muestra caja, cartera y márgenes en
            tiempo real. Ahora con <strong>Vetxi</strong>, un agente de IA que
            responde con los datos reales de tu negocio.
          </p>
          <div className="hero__actions">
            <a
              className="button button--brasa"
              href="#contacto"
              onClick={onRequestDemo}
            >
              Quiero una demostración
            </a>
            <a
              className="button button--ghost"
              href="#contacto"
              onClick={onRequestTrial}
            >
              Quiero probar Vendex
            </a>
          </div>
          <p className="hero__note">
            Te acompañamos en la instalación, la firma electrónica y la carga
            inicial de tus datos.
          </p>
        </div>

        <div className="hero__stage">
          <figure className="invoice-wrap">
            <div className="invoice-frame">
              <div className="invoice-docs" aria-hidden="true">
                <span className="invoice-doc invoice-doc--retention">
                  <span className="invoice-doc__label">Retención</span>
                  <span className="invoice-doc__meta">RT-001-002-000018</span>
                </span>
                <span className="invoice-doc invoice-doc--credit">
                  <span className="invoice-doc__label">Nota de crédito</span>
                  <span className="invoice-doc__meta">NC-001-002-000042</span>
                </span>
                <span className="invoice-doc invoice-doc--debit">
                  <span className="invoice-doc__label">Nota de débito</span>
                  <span className="invoice-doc__meta">ND-001-002-000007</span>
                </span>
                <span className="invoice-doc invoice-doc--remission">
                  <span className="invoice-doc__label">Guía de remisión</span>
                  <span className="invoice-doc__meta">GR-001-002-000011</span>
                </span>
              </div>
              <span className="invoice-badge">
                <CheckIcon />
                Autorizada por el SRI
              </span>
              <img
                className="invoice-sheet"
                src={facturaRide}
                alt="Factura electrónica real emitida con Vendex y autorizada por el SRI, en ambiente de pruebas, con los datos del emisor, la autorización y el código de barras difuminados."
                width={1150}
                height={1124}
                decoding="async"
              />
            </div>

            <aside className="vetxi-note">
              <VetxiMark className="vetxi-note__mark" />
              <p>
                <strong>Vetxi</strong>
                Quedan 6 amortiguadores en la matriz y 2 en la sucursal Norte.
              </p>
            </aside>

            <figcaption className="invoice-caption">
              Factura real emitida con Vendex en ambiente de pruebas. Datos
              sensibles difuminados.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
