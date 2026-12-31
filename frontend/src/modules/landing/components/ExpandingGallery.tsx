import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'

export interface ExpandingGallerySlide {
  id: string
  tag: string
  title: string
  description: string
  image: string
  alt: string
}

interface ExpandingGalleryProps {
  slides: ExpandingGallerySlide[]
  ariaLabel?: string
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6.5 2.5h-4v4m7-4h4v4m0 7v-4h-4m-7 0v4h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m5 5 10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m15 6-6 6 6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ExpandingGallery({
  slides,
  ariaLabel = 'Galería de capturas',
}: ExpandingGalleryProps) {
  const total = slides.length
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const activeIndex = hoveredIndex ?? selectedIndex
  const lightboxSlide =
    lightboxIndex !== null ? slides[lightboxIndex] : undefined

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (lightboxIndex !== null) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else if (dialog.open) {
      dialog.close()
    }
  }, [lightboxIndex])

  useEffect(
    () => () => {
      document.body.style.overflow = ''
    },
    [],
  )

  const openLightbox = useCallback((index: number) => {
    setSelectedIndex(index)
    setHoveredIndex(null)
    setLightboxIndex(index)
  }, [])

  const showLightboxSlide = useCallback(
    (index: number) => {
      if (total === 0) return
      const next = ((index % total) + total) % total
      setSelectedIndex(next)
      setHoveredIndex(null)
      setLightboxIndex(next)
    },
    [total],
  )

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    setLightboxIndex(null)
  }, [])

  const handleDialogClose = useCallback(() => {
    document.body.style.overflow = ''
    setLightboxIndex(null)
  }, [])

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeLightbox()
  }

  const handleLightboxKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (lightboxIndex === null) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showLightboxSlide(lightboxIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showLightboxSlide(lightboxIndex + 1)
    }
  }

  if (total === 0) return null

  return (
    <>
      <div
        className="expanding-gallery"
        role="group"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <div
          className="expanding-gallery__panels"
          style={{
            gridTemplateColumns: slides
              .map((_, index) =>
                index === activeIndex
                  ? '60%'
                  : 'calc(10% - var(--expanding-gap))',
              )
              .join(' '),
          }}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex
            return (
              <article
                key={slide.id}
                className={`expanding-gallery__panel${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setHoveredIndex(index)}
              >
                <img
                  className="expanding-gallery__image"
                  src={slide.image}
                  alt={slide.alt}
                  width={1307}
                  height={733}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                />
                <div className="expanding-gallery__shade" aria-hidden="true" />

                <button
                  type="button"
                  className="expanding-gallery__select"
                  aria-label={`${slide.title}: ${slide.description}`}
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedIndex(index)
                    setHoveredIndex(null)
                  }}
                  onFocus={() => {
                    setSelectedIndex(index)
                    setHoveredIndex(null)
                  }}
                />

                <div className="expanding-gallery__rail" aria-hidden="true">
                  <span className="expanding-gallery__rail-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="expanding-gallery__rail-title">
                    {slide.title}
                  </span>
                </div>

                <div
                  className="expanding-gallery__content"
                  aria-hidden={isActive ? undefined : true}
                >
                  <span className="expanding-gallery__tag">{slide.tag}</span>
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                  {isActive ? (
                    <button
                      type="button"
                      className="expanding-gallery__expand"
                      aria-label={`Ampliar captura: ${slide.title}`}
                      onClick={() => openLightbox(index)}
                    >
                      <ExpandIcon />
                      Ampliar
                    </button>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="expanding-lightbox"
        aria-label={
          lightboxSlide
            ? `Captura ampliada: ${lightboxSlide.title}`
            : 'Captura ampliada'
        }
        onClose={handleDialogClose}
        onClick={handleDialogClick}
        onKeyDown={handleLightboxKeyDown}
      >
        {lightboxSlide && lightboxIndex !== null ? (
          <div className="expanding-lightbox__panel">
            <div className="expanding-lightbox__head">
              <div className="expanding-lightbox__heading">
                <span className="expanding-gallery__tag">
                  {lightboxSlide.tag}
                </span>
                <h3>{lightboxSlide.title}</h3>
              </div>
              <button
                type="button"
                className="expanding-lightbox__close"
                aria-label="Cerrar captura ampliada"
                onClick={closeLightbox}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="expanding-lightbox__stage">
              <button
                type="button"
                className="expanding-lightbox__arrow expanding-lightbox__arrow--prev"
                aria-label="Diapositiva anterior"
                onClick={() => showLightboxSlide(lightboxIndex - 1)}
              >
                <ChevronLeftIcon />
              </button>
              <img
                key={lightboxSlide.id}
                className="expanding-lightbox__image"
                src={lightboxSlide.image}
                alt={lightboxSlide.alt}
                width={1307}
                height={733}
                draggable={false}
              />
              <button
                type="button"
                className="expanding-lightbox__arrow expanding-lightbox__arrow--next"
                aria-label="Diapositiva siguiente"
                onClick={() => showLightboxSlide(lightboxIndex + 1)}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="expanding-lightbox__foot">
              <p>{lightboxSlide.description}</p>
              <span className="expanding-lightbox__counter">
                <strong>{String(lightboxIndex + 1).padStart(2, '0')}</strong>
                <span>/ {String(total).padStart(2, '0')}</span>
              </span>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
