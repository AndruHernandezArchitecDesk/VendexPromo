import { problems } from '../content'

export function ProblemsSection() {
  return (
    <section className="section problems" aria-labelledby="problems-title">
      <div className="container">
        <div className="problems__head">
          <h2 id="problems-title" className="display-2">
            Lo que de verdad frena una venta.
          </h2>
          <p>
            Un mostrador pierde clientes por cosas pequeñas: una factura que no
            sale, un repuesto que nadie encuentra o una deuda que vive en un
            cuaderno. Vendex está hecho para quitarlas del camino.
          </p>
        </div>

        <ul className="problems__list">
          {problems.map((problem, index) => {
            const itemClass =
              index === 0
                ? 'problems__item problems__item--feature'
                : `problems__item problems__item--side problems__item--side-${index}`

            return (
              <li key={problem.title} className={itemClass}>
                <span className="problems__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{problem.title}</h3>
                <p>{problem.body}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
