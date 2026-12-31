import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type TransitionEvent,
} from 'react'

export interface CarouselSlide {
  id: string
  tag: string
  title: string
  description: string
  image: string
  alt: string
  portrait?: boolean
  swatch?: string
}

interface GlassyCarouselProps {
  slides: CarouselSlide[]
  ariaLabel?: string
  autoPlayInterval?: number
}

interface DragState {
  startX: number
  startY: number
  width: number
  axis: 'x' | 'y' | null
  pointerId: number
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

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4.5 2.6 13 8l-8.5 5.4V2.6Z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="3.4" y="2.6" width="3.2" height="10.8" rx="1" />
      <rect x="9.4" y="2.6" width="3.2" height="10.8" rx="1" />
    </svg>
  )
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

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

export function GlassyCarousel({
  slides,
  ariaLabel = 'Galería de capturas',
  autoPlayInterval = 6500,
}: GlassyCarouselProps) {
  const total = slides.length
  const reducedMotion = usePrefersReducedMotion()

  // Posición en la pista con clones: 0 = clon del último, 1..total = reales,
  // total + 1 = clon del primero. Así el bucle es continuo en ambos sentidos.
  const [pos, setPos] = useState(1)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isSnapping, setIsSnapping] = useState(false)
  const [autoplay, setAutoplay] = useState(() => !reducedMotion)
  const [isHovering, setIsHovering] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const dragRef = useRef<DragState | null>(null)
  const lastOffsetRef = useRef(0)
  const suppressOpenRef = useRef(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const activeIndex = useMemo(() => {
    if (total === 0) return 0
    return (((pos - 1) % total) + total) % total
  }, [pos, total])

  const activeSlide = slides[activeIndex]
  const isAutoPlaying = autoplay && !reducedMotion
  const lightboxSlide =
    lightboxIndex !== null ? slides[lightboxIndex] : undefined

  useEffect(() => {
    if (
      !isAutoPlaying ||
      lightboxIndex !== null ||
      total < 2 ||
      isDragging ||
      isHovering ||
      isFocusWithin
    ) {
      return
    }
    const interval = window.setInterval(() => {
      setPos((current) => current + 1)
    }, autoPlayInterval)
    return () => window.clearInterval(interval)
  }, [
    isAutoPlaying,
    lightboxIndex,
    total,
    isDragging,
    isHovering,
    isFocusWithin,
    autoPlayInterval,
  ])

  useEffect(() => {
    if (!isSnapping) return
    const frame = window.requestAnimationFrame(() => setIsSnapping(false))
    return () => window.cancelAnimationFrame(frame)
  }, [isSnapping])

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

  const stopAutoplay = useCallback(() => setAutoplay(false), [])

  const goNext = useCallback(() => {
    setPos((current) => current + 1)
    stopAutoplay()
  }, [stopAutoplay])

  const goPrev = useCallback(() => {
    setPos((current) => current - 1)
    stopAutoplay()
  }, [stopAutoplay])

  const goTo = useCallback(
    (index: number) => {
      stopAutoplay()
      setPos((current) => {
        if (total < 2) return current
        const currentIndex = (((current - 1) % total) + total) % total
        // Si el salto cruza el extremo, usa el clon más cercano.
        if (index === 0 && currentIndex === total - 1) return total + 1
        if (index === total - 1 && currentIndex === 0) return 0
        return index + 1
      })
    },
    [stopAutoplay, total],
  )

  const openLightbox = useCallback(
    (index: number) => {
      stopAutoplay()
      setLightboxIndex(index)
    },
    [stopAutoplay],
  )

  const showLightboxSlide = useCallback(
    (index: number) => {
      if (total === 0) return
      const next = ((index % total) + total) % total
      setLightboxIndex(next)
      goTo(next)
    },
    [goTo, total],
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

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.propertyName !== 'transform') return
    if (pos === total + 1) {
      setIsSnapping(true)
      setPos(1)
    } else if (pos === 0) {
      setIsSnapping(true)
      setPos(total)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(total - 1)
    } else if (
      (event.key === 'Enter' || event.key === ' ') &&
      event.target === event.currentTarget
    ) {
      event.preventDefault()
      openLightbox(activeIndex)
    }
  }

  const handleFocus = () => setIsFocusWithin(true)

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocusWithin(false)
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if ((event.target as HTMLElement).closest('button')) return

    suppressOpenRef.current = false
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      width: event.currentTarget.clientWidth,
      axis: null,
      pointerId: event.pointerId,
    }
    lastOffsetRef.current = 0
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y'
      if (drag.axis === 'x') {
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
      }
    }

    if (drag.axis !== 'x') return

    event.preventDefault()
    const limit = drag.width * 0.95
    const nextOffset = Math.max(-limit, Math.min(limit, dx))
    lastOffsetRef.current = nextOffset
    setDragOffset(nextOffset)
  }

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (drag.axis !== 'x') return

    suppressOpenRef.current = true
    const offset = lastOffsetRef.current
    lastOffsetRef.current = 0
    const threshold = Math.min(120, Math.max(56, drag.width * 0.16))

    setDragOffset(0)
    setIsDragging(false)

    if (offset <= -threshold) {
      stopAutoplay()
      setPos((current) => current + 1)
    } else if (offset >= threshold) {
      stopAutoplay()
      setPos((current) => current - 1)
    }
  }

  const cancelDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    dragRef.current = null
    lastOffsetRef.current = 0
    setDragOffset(0)
    setIsDragging(false)
  }

  const handleViewportClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    if (suppressOpenRef.current) {
      suppressOpenRef.current = false
      return
    }
    openLightbox(activeIndex)
  }

  const trackSlides = useMemo(() => {
    if (total === 0) return []
    return [
      {
        slide: slides[total - 1],
        realIndex: -1,
        position: 0,
        clone: true,
      },
      ...slides.map((slide, index) => ({
        slide,
        realIndex: index,
        position: index + 1,
        clone: false,
      })),
      {
        slide: slides[0],
        realIndex: -1,
        position: total + 1,
        clone: true,
      },
    ]
  }, [slides, total])

  if (!activeSlide) return null

  return (
    <>
      <div
        className={`glassy-carousel${isDragging ? ' is-dragging' : ''}`}
        role="region"
        aria-roledescription="carrusel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="glassy-carousel__ambient" aria-hidden="true">
          <img
            key={activeSlide.id}
            className="glassy-carousel__ambient-image"
            src={activeSlide.image}
            alt=""
          />
        </div>

        <div className="glassy-carousel__stage">
          <div
            className="glassy-carousel__viewport"
            onClick={handleViewportClick}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={cancelDrag}
          >
            <div
              className={`glassy-carousel__track${isSnapping ? ' is-snapping' : ''}${isDragging ? ' is-dragging' : ''}`}
              style={{
                transform: `translate3d(calc(${-pos * 100}% + ${dragOffset}px), 0, 0)`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {trackSlides.map(({ slide, realIndex, position, clone }) => {
                const hidden = clone || realIndex !== activeIndex
                return (
                  <figure
                    key={`${clone ? 'clone' : 'slide'}-${position}-${slide.id}`}
                    className={
                      slide.portrait
                        ? 'glassy-carousel__slide glassy-carousel__slide--portrait'
                        : 'glassy-carousel__slide'
                    }
                    role="group"
                    aria-roledescription="diapositiva"
                    aria-label={`${realIndex + 1} de ${total}: ${slide.title}`}
                    aria-hidden={hidden ? true : undefined}
                  >
                    <img
                      src={slide.image}
                      alt={hidden ? '' : slide.alt}
                      width={slide.portrait ? 493 : 1307}
                      height={slide.portrait ? 522 : 733}
                      loading={realIndex === 0 || realIndex === 1 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                  </figure>
                )
              })}
            </div>

            <button
              type="button"
              className="glassy-carousel__arrow glassy-carousel__arrow--prev"
              aria-label="Diapositiva anterior"
              onClick={goPrev}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="glassy-carousel__arrow glassy-carousel__arrow--next"
              aria-label="Diapositiva siguiente"
              onClick={goNext}
            >
              <ChevronRightIcon />
            </button>

            <span className="glassy-carousel__zoom-hint" aria-hidden="true">
              <ExpandIcon />
              Ampliar
            </span>
          </div>

          <div className="glassy-carousel__footer">
            <div
              key={activeSlide.id}
              className="glassy-carousel__caption"
              aria-live={isAutoPlaying ? 'off' : 'polite'}
            >
              <div className="glassy-carousel__tag-row">
                <span className="glassy-carousel__tag">{activeSlide.tag}</span>
                {activeSlide.swatch ? (
                  <span
                    className={`glassy-carousel__swatch glassy-carousel__swatch--${activeSlide.swatch}`}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <h3>{activeSlide.title}</h3>
              <p>{activeSlide.description}</p>
            </div>

            <div className="glassy-carousel__bar">
              <span className="glassy-carousel__counter" aria-hidden="true">
                <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
                <span>/ {String(total).padStart(2, '0')}</span>
              </span>

              <div
                className="glassy-carousel__dots"
                role="group"
                aria-label="Seleccionar diapositiva"
              >
                {slides.map((slide, index) => {
                  const selected = index === activeIndex
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      className="glassy-carousel__dot"
                      aria-label={`Ver ${slide.title}`}
                      aria-current={selected ? 'true' : undefined}
                      onClick={() => goTo(index)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                className="glassy-carousel__toggle"
                aria-label={
                  isAutoPlaying
                    ? 'Pausar recorrido automático'
                    : 'Reanudar recorrido automático'
                }
                aria-pressed={isAutoPlaying}
                disabled={reducedMotion}
                onClick={() => setAutoplay((current) => !current)}
              >
                {isAutoPlaying ? <PauseIcon /> : <PlayIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="glassy-lightbox"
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
          <div className="glassy-lightbox__panel">
            <div className="glassy-lightbox__head">
              <div className="glassy-lightbox__heading">
                <span className="glassy-carousel__tag">
                  {lightboxSlide.tag}
                </span>
                <h3>{lightboxSlide.title}</h3>
              </div>
              <button
                type="button"
                className="glassy-lightbox__close"
                aria-label="Cerrar captura ampliada"
                onClick={closeLightbox}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="glassy-lightbox__stage">
              <button
                type="button"
                className="glassy-lightbox__arrow glassy-lightbox__arrow--prev"
                aria-label="Diapositiva anterior"
                onClick={() => showLightboxSlide(lightboxIndex - 1)}
              >
                <ChevronLeftIcon />
              </button>
              <img
                key={lightboxSlide.id}
                className={`glassy-lightbox__image${lightboxSlide.portrait ? ' glassy-lightbox__image--portrait' : ''}`}
                src={lightboxSlide.image}
                alt={lightboxSlide.alt}
                width={lightboxSlide.portrait ? 493 : 1307}
                height={lightboxSlide.portrait ? 522 : 733}
                draggable={false}
              />
              <button
                type="button"
                className="glassy-lightbox__arrow glassy-lightbox__arrow--next"
                aria-label="Diapositiva siguiente"
                onClick={() => showLightboxSlide(lightboxIndex + 1)}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="glassy-lightbox__foot">
              <p>{lightboxSlide.description}</p>
              <span className="glassy-lightbox__counter">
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
