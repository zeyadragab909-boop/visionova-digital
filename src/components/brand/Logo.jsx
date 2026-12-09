import { useId } from 'react'
import { Link } from 'react-router-dom'

// Visionova Digital mark: geometric "V" built from white and teal facets (vector trace of the brand logo).
export function LogoMark({ className = 'logo__mark', title }) {
  const id = useId()
  return (
    <svg className={className} viewBox="8 -62 480 480" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#E6EDEB" /></linearGradient>
        <linearGradient id={`${id}-up`} x1="135" y1="206" x2="251" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#7FFFD4" /><stop offset=".35" stopColor="#00E6B8" /><stop offset="1" stopColor="#006B5A" /></linearGradient>
        <linearGradient id={`${id}-dk`} x1="135" y1="206" x2="245" y2="280" gradientUnits="userSpaceOnUse"><stop stopColor="#00B894" /><stop offset="1" stopColor="#003D33" /></linearGradient>
        <linearGradient id={`${id}-lg`} x1="205" y1="330" x2="334" y2="120" gradientUnits="userSpaceOnUse"><stop stopColor="#7FFFD4" /><stop offset=".3" stopColor="#00E6B8" /><stop offset="1" stopColor="#007A66" /></linearGradient>
        <linearGradient id={`${id}-tp`} x1="481" y1="16" x2="344" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#00F5C4" /><stop offset="1" stopColor="#00B894" /></linearGradient>
      </defs>
      <path d="M16.0 16.0L136.0 16.0Q145.0 16.0 149.5 23.8L188.0 91.0L123.0 192.0Z" fill={`url(#${id}-w)`} />
      <path d="M253.0 23.0L326.0 68.0L299.0 112.0Z" fill={`url(#${id}-w)`} />
      <path d="M348.0 91.0L481.0 171.0L348.0 249.0Z" fill={`url(#${id}-w)`} />
      <path d="M344.0 65.0L384.1 23.2Q391.0 16.0 401.0 16.0L481.0 16.0L421.0 110.0Z" fill={`url(#${id}-tp)`} />
      <path d="M253.0 23.0L135.0 206.0L245.0 241.0L251.0 236.0Z" fill={`url(#${id}-up)`} />
      <path d="M135.0 206.0L245.0 241.0L200.0 318.0Z" fill={`url(#${id}-dk)`} />
      <path d="M334.0 91.0L334.0 264.0L300.0 323.3Q295.0 332.0 287.1 338.1L290.7 335.3Q286.0 339.0 280.0 339.0L213.0 339.0Q208.0 339.0 206.1 334.4L200.0 319.0Z" fill={`url(#${id}-lg)`} />
    </svg>
  )
}

export default function Logo({ size = 'md', to = '/', className = '' }) {
  return (
    <Link to={to} className={`logo ${size === 'lg' ? 'logo--lg' : ''} ${className}`} aria-label="Visionova Digital">
      <LogoMark />
      <span className="logo__word" dir="ltr">
        VISIONOVA
        <small>DIGITAL</small>
      </span>
    </Link>
  )
}
