import { useEffect, useState } from 'react'
import vetxiRobot from '../../../assets/brand/vetxi-robot.webp'
import { heroVetxiSuggestions } from '../content'

const ROTATION_MS = 5000

export function HeroVetxi() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setReducedMotion(media.matches)
    handleChange()
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return
    let timer = 0
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (document.visibilityState === 'visible') {
          setActiveIndex(
            (current) => (current + 1) % heroVetxiSuggestions.length,
          )
        }
        schedule()
      }, ROTATION_MS)
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [paused, reducedMotion])

  const active = heroVetxiSuggestions[activeIndex]

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % heroVetxiSuggestions.length)
  }

  return (
    <aside
      className="hero-vetxi"
      aria-label="Vetxi, sugerencias para tu negocio"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero-vetxi__bubble">
        <div className="hero-vetxi__meta">
          <span className="hero-vetxi__name">Vetxi</span>
          <span className="hero-vetxi__topic">{active.topic}</span>
          <span className="hero-vetxi__count" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(heroVetxiSuggestions.length).padStart(2, '0')}
          </span>
        </div>

        <p key={active.id} className="hero-vetxi__text">
          {active.text}
        </p>

        <div className="hero-vetxi__controls">
          <div className="hero-vetxi__dots" aria-hidden="true">
            {heroVetxiSuggestions.map((suggestion, index) => (
              <span
                key={suggestion.id}
                className={
                  index === activeIndex
                    ? 'hero-vetxi__dot is-active'
                    : 'hero-vetxi__dot'
                }
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-vetxi__next"
            aria-label="Siguiente sugerencia de Vetxi"
            onClick={showNext}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="hero-vetxi__robot"
        aria-label="Vetxi: mostrar siguiente sugerencia"
        onClick={showNext}
      >
        <img
          src={vetxiRobot}
          alt=""
          width={620}
          height={611}
          decoding="async"
          draggable={false}
        />
      </button>
    </aside>
  )
}
