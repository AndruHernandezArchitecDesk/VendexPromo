import { Logo } from '../../../shared/components/BrandMarks'
import { navItems } from '../content'

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Logo />
          <p>Más que un ERP, un aliado inteligente.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Enlaces del pie de página">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__meta">
          <p>© 2026 Vendex. Hecho en Ecuador para negocios de mostrador.</p>
          <p>Vendex 2.0 con agente de IA Vetxi.</p>
        </div>
      </div>
    </footer>
  )
}
