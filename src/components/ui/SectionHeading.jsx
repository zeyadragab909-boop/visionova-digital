import Badge from './Badge'

export default function SectionHeading({ badge, title, text, center = false }) {
  return (
    <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
      {badge && <Badge>{badge}</Badge>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}
