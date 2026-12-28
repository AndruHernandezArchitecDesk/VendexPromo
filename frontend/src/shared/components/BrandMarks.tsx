import vendexMark from '../../assets/brand/vendex-v.webp'
import vetxiAvatar from '../../assets/brand/vetxi-avatar.webp'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={className ? `logo ${className}` : 'logo'}>
      <img
        className="logo__mark"
        src={vendexMark}
        alt=""
        width={360}
        height={255}
        aria-hidden="true"
      />
      <span className="logo__word">Vendex</span>
      <span className="logo__version">2.0</span>
    </span>
  )
}

export function VetxiMark({ className }: LogoProps) {
  return (
    <img
      className={className}
      src={vetxiAvatar}
      alt="Vetxi"
      width={192}
      height={192}
    />
  )
}
