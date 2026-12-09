import Container from './Container'

export default function Section({ tone = 'default', narrow, className = '', children, ...rest }) {
  return (
    <section className={`section ${tone === 'alt' ? 'section--alt' : ''} ${className}`} {...rest}>
      <Container narrow={narrow}>{children}</Container>
    </section>
  )
}
