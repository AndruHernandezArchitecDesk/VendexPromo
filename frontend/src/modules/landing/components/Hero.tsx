import { VetxiMark } from '../../../shared/components/BrandMarks'
import { CheckIcon } from '../../../shared/components/Icons'

interface HeroProps {
  onRequestDemo: () => void
  onRequestTrial: () => void
}

export function Hero({ onRequestDemo, onRequestTrial }: HeroProps) {
  return (
    <section id="inicio" className="hero on-dark">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">El que se anticipa a tu negocio.</h1>
          <p className="hero__lede">
            Vendex 2.0 es el ERP de mostrador que factura al SRI, controla tu
            inventario por sucursal y te muestra caja, cartera y márgenes en
            tiempo real. Ahora con <strong>Vetxi</strong>, un agente de IA que
            responde con los datos reales de tu negocio.
          </p>
          <div className="hero__actions">
            <a
              className="button button--amber"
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
          <div className="receipt-wrap">
            <div className="receipt-frame">
              <article
                className="receipt"
                aria-label="Ejemplo ilustrativo de una factura electrónica emitida con Vendex y autorizada por el SRI"
              >
                <header className="receipt__head">
                  <div>
                    <p className="receipt__brand">Vendex</p>
                    <p className="receipt__doc">Factura de venta</p>
                  </div>
                  <div className="receipt__meta">
                    <span>N.º 001-002-000012345</span>
                    <span>26 dic 2026, 10:42</span>
                  </div>
                </header>

                <div className="receipt__client">
                  <span>Cliente</span>
                  <strong>Juan Pérez</strong>
                </div>

                <ul className="receipt__items">
                  <li>
                    <span className="receipt__qty">1 ×</span>
                    <span className="receipt__item">
                      Amortiguador delantero
                      <small>Hilux 2020</small>
                    </span>
                    <span className="receipt__amount">$84,50</span>
                  </li>
                  <li>
                    <span className="receipt__qty">2 ×</span>
                    <span className="receipt__item">
                      Filtro de aceite
                      <small>Universal</small>
                    </span>
                    <span className="receipt__amount">$16,40</span>
                  </li>
                </ul>

                <dl className="receipt__totals">
                  <div>
                    <dt>Subtotal</dt>
                    <dd>$100,90</dd>
                  </div>
                  <div>
                    <dt>IVA 15 %</dt>
                    <dd>$15,14</dd>
                  </div>
                  <div className="receipt__total">
                    <dt>Total</dt>
                    <dd>$116,04</dd>
                  </div>
                </dl>

                <div className="receipt__sri">
                  <p className="receipt__sri-title">Estado en el SRI</p>
                  <ol
                    className="receipt__steps"
                    aria-label="Pasos de autorización del comprobante"
                  >
                    <li className="receipt__step receipt__step--signed">
                      <span className="receipt__dot">
                        <CheckIcon />
                      </span>
                      Firmada
                    </li>
                    <li className="receipt__step receipt__step--sent">
                      <span className="receipt__dot">
                        <CheckIcon />
                      </span>
                      Enviada
                    </li>
                    <li className="receipt__step receipt__step--authorized">
                      <span className="receipt__dot">
                        <CheckIcon />
                      </span>
                      Autorizada
                    </li>
                  </ol>
                </div>
              </article>
            </div>

            <aside className="vetxi-note">
              <VetxiMark className="vetxi-note__mark" />
              <p>
                <strong>Vetxi</strong>
                Quedan 6 amortiguadores en la matriz y 2 en la sucursal Norte.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
