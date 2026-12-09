export default function Container({ narrow = false, className = '', children, ...rest }) {
  return <div className={`container ${narrow ? 'container--narrow' : ''} ${className}`} {...rest}>{children}</div>
}
