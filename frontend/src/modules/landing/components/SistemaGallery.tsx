import { appScreens, themePreviews } from '../content'
import { GlassyCarousel, type CarouselSlide } from './GlassyCarousel'

interface SistemaGalleryProps {
  onRequestDemo: () => void
}

const gallerySlides: CarouselSlide[] = [
  ...themePreviews.map((theme) => ({
    id: `tema-${theme.id}`,
    tag: 'Dashboard',
    title: `Tema ${theme.label}`,
    description: theme.description,
    image: theme.image,
    alt: theme.alt,
    swatch: theme.id,
  })),
  ...appScreens.map((screen) => ({
    id: `pantalla-${screen.id}`,
    tag: screen.portrait ? 'Acceso' : 'Módulo',
    title: screen.title,
    description: screen.body,
    image: screen.image,
    alt: screen.alt,
    portrait: screen.portrait,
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
            Capturas reales del sistema con datos de demostración. Recorre los
            temas del dashboard, la facturación, el inventario, la caja y la
            reportería.
          </p>
        </div>

        <GlassyCarousel
          slides={gallerySlides}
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
