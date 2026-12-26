import { useRef, useState, type KeyboardEvent } from 'react'
import { CheckIcon } from '../../../shared/components/Icons'
import { productModules } from '../content'

export function ProductModules() {
  const [activeId, setActiveId] = useState(productModules[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeIndex = Math.max(
    productModules.findIndex((module) => module.id === activeId),
    0,
  )
  const active = productModules[activeIndex]

  const focusTab = (index: number) => {
    const nextIndex = (index + productModules.length) % productModules.length
    const next = productModules[nextIndex]
    setActiveId(next.id)
    tabRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(productModules.length - 1)
    }
  }

  return (
    <section
      id="producto"
      className="section modules"
      aria-labelledby="modules-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="modules-title" className="display-2">
            Todo tu negocio, en un mismo lugar.
          </h2>
          <p>
            Desde la cotización hasta el reporte para tu contador. Elige un
            módulo y mira lo que Vendex resuelve todos los días en el
            mostrador.
          </p>
        </div>

        <div className="modules__explorer">
          <div
            className="modules__tabs"
            role="tablist"
            aria-label="Módulos de Vendex"
          >
            {productModules.map((module, index) => {
              const selected = module.id === activeId
              return (
                <button
                  key={module.id}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  type="button"
                  role="tab"
                  id={`module-tab-${module.id}`}
                  className="modules__tab"
                  aria-selected={selected}
                  aria-controls={`module-panel-${module.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(module.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  {module.name}
                </button>
              )
            })}
          </div>

          <div
            key={active.id}
            id={`module-panel-${active.id}`}
            className="modules__panel"
            role="tabpanel"
            aria-labelledby={`module-tab-${active.id}`}
            tabIndex={0}
          >
            <div className="modules__panel-head">
              <p className="modules__name">{active.name}</p>
              <h3>{active.headline}</h3>
              <p>{active.summary}</p>
            </div>

            <ul className="modules__features">
              {active.features.map((feature) => (
                <li key={feature.title}>
                  <CheckIcon className="modules__check" />
                  <div>
                    <strong>{feature.title}</strong>
                    <span>{feature.detail}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="slip">
              <span className="slip__label">{active.callout.label}</span>
              <strong className="slip__value">{active.callout.value}</strong>
              <span className="slip__note">{active.callout.note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
