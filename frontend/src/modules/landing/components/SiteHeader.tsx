import { useState } from 'react'
import { Logo } from '../../../shared/components/BrandMarks'
import { CloseIcon, MenuIcon } from '../../../shared/components/Icons'
import { navItems } from '../content'

interface SiteHeaderProps {
  onRequestDemo: () => void
}

export function SiteHeader({ onRequestDemo }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleDemoClick = () => {
    closeMenu()
    onRequestDemo()
  }

  return (
    <header className="site-header">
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
