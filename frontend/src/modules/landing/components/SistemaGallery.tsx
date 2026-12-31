import { appScreens, themePreviews } from '../content'
import {
  ExpandingGallery,
  type ExpandingGallerySlide,
} from './ExpandingGallery'

interface SistemaGalleryProps {
  onRequestDemo: () => void
}

const dashboardTheme = themePreviews[0]

const galleryPanels: ExpandingGallerySlide[] = [
  ...(dashboardTheme
    ? [
        {
          id: `tema-${dashboardTheme.id}`,
          tag: 'Dashboard',
          title: `Tema ${dashboardTheme.label}`,
          description: dashboardTheme.description,
          image: dashboardTheme.image,
          alt: dashboardTheme.alt,
        },
      ]
    : []),
  ...appScreens.slice(0, 4).map((screen) => ({
    id: `pantalla-${screen.id}`,
    tag: 'Módulo',
    title: screen.title,
    description: screen.body,
    image: screen.image,
    alt: screen.alt,
  })),
]

export function SistemaGallery({ onRequestDemo }: SistemaGalleryProps) {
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
