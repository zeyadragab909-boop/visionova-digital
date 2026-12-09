export default function Card({ icon, title, interactive = false, className = '', children, ...rest }) {
  return (
    <div className={`card ${interactive ? 'card--interactive' : ''} ${className}`} {...rest}>
      {icon && <div className="card__icon" aria-hidden="true">{icon}</div>}
      {title && <h3>{title}</h3>}
      {children}
    </div>
  )
}
