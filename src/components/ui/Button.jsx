import { Link } from 'react-router-dom'

export default function Button({ to, href, variant = 'primary', size = 'md', iconEnd, className = '', children, ...rest }) {
  const cls = `btn btn--${variant} btn--${size} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {iconEnd && <span className="btn__icon" aria-hidden="true">{iconEnd}</span>}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button type="button" className={cls} {...rest}>{content}</button>
}
