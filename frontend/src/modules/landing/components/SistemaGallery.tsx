import { useRef, useState, type KeyboardEvent } from 'react'
import { appScreens, themePreviews } from '../content'

interface SistemaGalleryProps {
  onRequestDemo: () => void
}

export function SistemaGallery({ onRequestDemo }: SistemaGalleryProps) {
  const [activeId, setActiveId] = useState(themePreviews[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeIndex = Math.max(
    themePreviews.findIndex((theme) => theme.id === activeId),
    0,
  )
  const active = themePreviews[activeIndex]
  const wideScreens = appScreens.filter((screen) => !screen.portrait)
  const loginScreen = appScreens.find((screen) => screen.portrait)

  const focusTab = (index: number) => {
    const nextIndex = (index + themePreviews.length) % themePreviews.length
    setActiveId(themePreviews[nextIndex].id)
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
      focusTab(themePreviews.length - 1)
    }
  }

  return (
    <section
      id="sistema"
      className="section gallery on-dark"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="section-head gallery__head">
          <h2 id="gallery-title" className="display-2">
            Así se ve Vendex 2.0.
          </h2>
          <p>
            Capturas reales del sistema con datos de demostración. Elige un
            tema para el dashboard y recorre la facturación, el inventario, la
            caja y la reportería.
          </p>
        </div>

        <figure className="showcase">
          <div
            className="showcase__tabs"
            role="tablist"
            aria-label="Temas de Vendex 2.0"
          >
            {themePreviews.map((theme, index) => {
              const selected = theme.id === activeId
              return (
                <button
                  key={theme.id}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  type="button"
                  role="tab"
                  id={`theme-tab-${theme.id}`}
                  className="showcase__tab"
                  aria-selected={selected}
                  aria-controls="showcase-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(theme.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span
                    className={`showcase__swatch showcase__swatch--${theme.id}`}
                    aria-hidden="true"
                  />
                  {theme.label}
                </button>
              )
            })}
          </div>

          <div
            id="showcase-panel"
            className="showcase__panel"
            role="tabpanel"
            aria-labelledby={`theme-tab-${active.id}`}
            tabIndex={0}
          >
            <img
              key={active.id}
              className="showcase__image"
              src={active.image}
              alt={active.alt}
              width={1307}
              height={696}
              loading="lazy"
              decoding="async"
            />
          </div>

          <figcaption className="showcase__caption">
            <strong>Dashboard principal · tema {active.label}.</strong>{' '}
            {active.description}
          </figcaption>
        </figure>

        <div className="gallery__grid">
          {wideScreens.map((screen) => (
            <figure key={screen.id} className="screen-card">
              <div className="screen-card__frame">
                <img
                  src={screen.image}
                  alt={screen.alt}
                  width={1307}
                  height={733}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <h3>{screen.title}</h3>
                <p>{screen.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="gallery__closing">
          {loginScreen ? (
            <figure className="login-card">
              <img
                src={loginScreen.image}
                alt={loginScreen.alt}
                width={493}
                height={522}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <h3>{loginScreen.title}</h3>
                <p>{loginScreen.body}</p>
              </figcaption>
            </figure>
          ) : null}

          <article className="gallery__note">
            <h3>¿Lo vemos con tus datos?</h3>
            <p>
              Agenda una demostración y revisamos tu facturación, inventario y
              caja con calma.
            </p>
            <a
              className="button button--outline"
              href="#contacto"
              onClick={onRequestDemo}
            >
              Quiero una demostración
            </a>
            <p className="gallery__note-small">
              Las capturas usan datos de demostración; los datos sensibles
              están difuminados.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
