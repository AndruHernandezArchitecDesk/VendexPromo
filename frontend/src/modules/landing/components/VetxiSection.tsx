import { useRef, useState, type KeyboardEvent } from 'react'
import { VetxiMark } from '../../../shared/components/BrandMarks'
import { CheckIcon } from '../../../shared/components/Icons'
import vetxiRobot from '../../../assets/brand/vetxi-robot.webp'
import {
  evidenceLevels,
  roleOutcomes,
  vetxiDemoEntries,
  vetxiPoints,
} from '../content'

export function VetxiSection() {
  const [activeId, setActiveId] = useState(vetxiDemoEntries[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeIndex = Math.max(
    vetxiDemoEntries.findIndex((entry) => entry.id === activeId),
    0,
  )
  const active = vetxiDemoEntries[activeIndex]

  const focusTab = (index: number) => {
    const nextIndex = (index + vetxiDemoEntries.length) % vetxiDemoEntries.length
    setActiveId(vetxiDemoEntries[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(vetxiDemoEntries.length - 1)
    }
  }

  return (
    <section id="vetxi" className="section vetxi on-dark" aria-labelledby="vetxi-title">
      <div className="container">
        <div className="vetxi__grid">
          <div className="vetxi__copy">
            <div className="vetxi__brand">
              <img
                className="vetxi__robot"
                src={vetxiRobot}
                alt=""
                width={620}
                height={611}
                aria-hidden="true"
              />
              <div>
                <p className="vetxi__name">Vetxi</p>
                <p className="vetxi__role">Agente de IA de Vendex</p>
              </div>
            </div>

            <h2 id="vetxi-title" className="display-2">
              Pregúntale a tu negocio. Vetxi responde con datos reales.
            </h2>
            <p className="vetxi__lede">
              Sin exportar a otra herramienta ni esperar un reporte: Vetxi
              consulta tu ERP en lenguaje natural y te muestra de dónde sale
              cada respuesta.
            </p>

            <ul className="vetxi__points">
              {vetxiPoints.map((point) => (
                <li key={point.title}>
                  <CheckIcon className="vetxi__check" />
                  <div>
                    <strong>{point.title}</strong>
                    <p>{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="console">
            <div
              className="console__tabs"
              role="tablist"
              aria-label="Preguntas de ejemplo para Vetxi"
            >
              {vetxiDemoEntries.map((entry, index) => {
                const selected = entry.id === activeId
                return (
                  <button
                    key={entry.id}
                    ref={(element) => {
                      tabRefs.current[index] = element
                    }}
                    type="button"
                    role="tab"
                    id={`vetxi-tab-${entry.id}`}
                    className="console__tab"
                    aria-selected={selected}
                    aria-controls={`vetxi-panel-${entry.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(entry.id)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    {entry.shortLabel}
                  </button>
                )
              })}
            </div>

            <div
              key={active.id}
              id={`vetxi-panel-${active.id}`}
              className="console__panel"
              role="tabpanel"
              aria-labelledby={`vetxi-tab-${active.id}`}
              tabIndex={0}
            >
              <div className="console__question">
                <span className="console__you">Tú</span>
                <p>{active.question}</p>
              </div>

              <div className="console__answer">
                <VetxiMark className="console__vetxi" />
                <div className="console__answer-body">
                  <p className="console__answer-label">Vetxi</p>
                  <p className="console__answer-text">{active.answer}</p>

                  <dl className="console__rows">
                    {active.rows.map((row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="console__footnote">{active.footnote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="vetxi__meta">
          <div className="vetxi__evidence">
            <h3>Qué tan fuerte es una sugerencia</h3>
            <ul>
              {evidenceLevels.map((item) => (
                <li key={item.level}>
                  <div className="vetxi__evidence-head">
                    <strong>{item.level}</strong>
                    <span
                      className="meter"
                      role="img"
                      aria-label={`Fuerza ${item.strength} de 3`}
                    >
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={
                            step <= item.strength
                              ? 'meter__bar meter__bar--on'
                              : 'meter__bar'
                          }
                        />
                      ))}
                    </span>
                  </div>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="vetxi__roles">
            <h3>Qué le resuelve a cada rol</h3>
            <dl>
              {roleOutcomes.map((item) => (
                <div key={item.role}>
                  <dt>{item.role}</dt>
                  <dd>{item.outcome}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
