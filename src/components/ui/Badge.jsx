export default function Badge({ dot = true, className = '', children }) {
  return (
    <span className={`badge ${className}`}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
