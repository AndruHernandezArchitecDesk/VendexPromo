import { sriSteps } from '../content'

export function SriFlow() {
  return (
    <section className="section sri" aria-labelledby="sri-title">
      <div className="container">
        <div className="sri__panel">
          <div className="sri__intro">
            <h2 id="sri-title" className="display-2">
              Tu factura llega al SRI, incluso cuando el SRI no responde.
            </h2>
            <p>
              La venta no se detiene esperando una respuesta. Vendex firma,
              encola y reintenta por ti, y te dice con claridad en qué estado
              está cada comprobante.
            </p>
          </div>

          <ol className="sri__steps">
            {sriSteps.map((step, index) => (
              <li key={step.title} className="sri__step">
                <span className="sri__index" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
