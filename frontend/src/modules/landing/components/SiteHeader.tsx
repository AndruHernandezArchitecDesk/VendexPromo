import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import { Logo } from '../../../shared/components/BrandMarks'
import { CloseIcon, MenuIcon } from '../../../shared/components/Icons'
import { navItems } from '../content'

interface SiteHeaderProps {
  onRequestDemo: () => void
}

export function SiteHeader({ onRequestDemo }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const pulseTimeout = useRef<number | null>(null)

  const closeMenu = () => setMenuOpen(false)

  const handleDemoClick = () => {
    closeMenu()
    onRequestDemo()
  }

  const positionLens = useCallback((clientX: number, clientY: number) => {
    const bar = barRef.current
    if (!bar) return
    const rect = bar.getBoundingClientRect()
    bar.style.setProperty('--lens-x', `${clientX - rect.left}px`)
    bar.style.setProperty('--lens-y', `${clientY - rect.top}px`)
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    positionLens(event.clientX, event.clientY)
    barRef.current?.classList.add('is-hovering')
  }

  const handlePointerLeave = () => {
    barRef.current?.classList.remove('is-hovering')
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const bar = barRef.current
    if (!bar) return

    positionLens(event.clientX, event.clientY)
    bar.classList.remove('is-tapped')
    // Reinicia la animación del pulso si se toca varias veces seguidas.
    void bar.offsetWidth
    bar.classList.add('is-tapped')

    if (pulseTimeout.current !== null) window.clearTimeout(pulseTimeout.current)
    pulseTimeout.current = window.setTimeout(() => {
      bar.classList.remove('is-tapped')
      pulseTimeout.current = null
    }, 700)
  }

  useEffect(
    () => () => {
      if (pulseTimeout.current !== null) window.clearTimeout(pulseTimeout.current)
    },
    [],
  )

  return (
    <header className="site-header">
      <div
        ref={barRef}
        className="site-header__bar"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
      >
        <span className="site-header__lens" aria-hidden="true" />

        <div className="container site-header__inner">
          <a
            className="site-header__brand"
            href="#inicio"
            aria-label="Vendex 2.0, ir al inicio"
            onClick={closeMenu}
          >
            <Logo />
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              className="button button--brasa button--small site-header__cta"
              href="#contacto"
              onClick={handleDemoClick}
            >
              Quiero una demostración
            </a>
            <button
              className="site-header__toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <nav id="menu-movil" className="mobile-nav" aria-label="Navegación móvil">
          <div className="container mobile-nav__inner">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav__link"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              className="button button--brasa mobile-nav__cta"
              href="#contacto"
              onClick={handleDemoClick}
            >
              Quiero una demostración
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
