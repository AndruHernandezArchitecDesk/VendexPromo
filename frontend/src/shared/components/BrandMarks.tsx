interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={className ? `logo ${className}` : 'logo'}>
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="4" fill="currentColor" />
        <path
          d="M8 8h5.6l2.4 9.2L18.4 8H24l-5.2 16h-5.6L8 8Z"
          fill="var(--logo-cutout, #FFC53D)"
        />
      </svg>
      <span className="logo__word">Vendex</span>
      <span className="logo__version">2.0</span>
    </span>
  )
}

export function VetxiMark({ className }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Vetxi"
    >
      <rect width="64" height="64" rx="12" fill="#FFC53D" />
      <path
        d="M13.5 33.5c0-8.8 5.7-14.5 15.6-14.5 7.2 0 12.2 2.7 15.1 7.2l4.5 1.8c1.9.8 2 3.4.2 4.3l-4.3 2c-1 7.7-7 12.2-16.2 12.2-9.9 0-15-5.3-14.9-13Z"
        fill="#0B251F"
      />
      <ellipse cx="21.5" cy="18.8" rx="3.7" ry="4.8" fill="#0B251F" />
      <ellipse cx="41.5" cy="17.8" rx="3.7" ry="4.8" fill="#0B251F" />
      <circle cx="36" cy="29" r="2" fill="#FFC53D" />
      <ellipse cx="45.5" cy="35.5" rx="4.3" ry="3.1" fill="#FFC53D" fillOpacity=".3" />
    </svg>
  )
}
