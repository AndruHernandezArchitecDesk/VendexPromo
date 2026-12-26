import { processSteps } from '../content'

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="section how"
      aria-labelledby="how-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="how-title" className="display-2">
            De tu solicitud a tu primer comprobante.
          </h2>
          <p>
            Cuatro pasos claros. La prueba se activa cuando coordinamos contigo
            y te acompañamos en la puesta en marcha.
          </p>
        </div>

        <ol className="how__steps">
          {processSteps.map((step, index) => (
            <li key={step.title} className="how__step">
              <span className="how__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
