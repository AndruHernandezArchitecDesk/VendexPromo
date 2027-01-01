import { useState } from 'react'
import { appScreens, themeGalleries } from '../content'
import {
  ExpandingGallery,
  type ExpandingGallerySlide,
} from './ExpandingGallery'

interface SistemaGalleryProps {
  onRequestDemo: () => void
}

export function SistemaGallery({ onRequestDemo }: SistemaGalleryProps) {
  const [activeThemeId, setActiveThemeId] = useState(themeGalleries[0].id)
  const activeTheme =
    themeGalleries.find((theme) => theme.id === activeThemeId) ??
    themeGalleries[0]
  const dashboardTheme = activeTheme.preview
  const [facturacion, inventario, caja, reporteria] = appScreens

  const galleryPanels: ExpandingGallerySlide[] = [
    {
      id: 'tema-dashboard',
      tag: 'Dashboard',
      title: `Tema ${activeTheme.label}`,
      description: dashboardTheme.description,
      image: dashboardTheme.image,
      alt: dashboardTheme.alt,
    },
    {
      id: 'pantalla-facturacion',
      tag: 'Módulo',
      title: facturacion.title,
      description: facturacion.body,
      image: activeTheme.modules.facturacion,
      alt: `${facturacion.alt} Tema ${activeTheme.label}.`,
    },
    {
      id: 'pantalla-inventario',
      tag: 'Módulo',
      title: inventario.title,
      description: inventario.body,
      image: activeTheme.modules.inventario,
      alt: `${inventario.alt} Tema ${activeTheme.label}.`,
    },
    {
      id: 'pantalla-caja',
      tag: 'Módulo',
      title: caja.title,
      description: caja.body,
      image: activeTheme.modules.caja,
      alt: `${caja.alt} Tema ${activeTheme.label}.`,
    },
    {
      id: 'pantalla-reporteria',
      tag: 'Módulo',
      title: reporteria.title,
      description: reporteria.body,
      image: activeTheme.modules.reporteria,
      alt: `${reporteria.alt} Tema ${activeTheme.label}.`,
    },
  ]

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
            Capturas reales del sistema con datos de demostración. Recorre el
            dashboard, la facturación, el inventario, la caja y la reportería.
          </p>
        </div>

        <div
          className="gallery-themes"
          role="group"
          aria-label="Tema de las capturas"
        >
          <span className="gallery-themes__label" aria-hidden="true">
            Tema
          </span>
          <div className="gallery-themes__list">
            {themeGalleries.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className="gallery-themes__button"
                aria-pressed={theme.id === activeTheme.id}
                onClick={() => setActiveThemeId(theme.id)}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        <ExpandingGallery
          slides={galleryPanels}
          ariaLabel="Capturas de Vendex 2.0"
        />

        <article className="gallery__note">
          <div className="gallery__note-copy">
            <h3>¿Lo vemos con tus datos?</h3>
            <p>
              Agenda una demostración y revisamos tu facturación, inventario y
              caja con calma.
            </p>
            <p className="gallery__note-small">
              Las capturas usan datos de demostración; los datos sensibles
              están difuminados.
            </p>
          </div>
          <a
            className="button button--outline"
            href="#contacto"
            onClick={onRequestDemo}
          >
            Quiero una demostración
          </a>
        </article>
      </div>
    </section>
  )
}
