import { contactValue, site } from '../../config/site'
import { useI18n } from '../../i18n'

// Shows a real contact detail as a link, or a clearly marked editable placeholder when it is not set yet.
export default function ContactValue({ field, className = '' }) {
  const { lang } = useI18n()
  const { value, text, isPlaceholder } = contactValue(field, lang)
  if (isPlaceholder) return <mark className={`ph ${className}`} dir="ltr" title="Edit in src/config/site.js">{text}</mark>
  if (field === 'email') return <a href={`mailto:${value}`} dir="ltr" className={className}>{value}</a>
  if (field === 'phone') return <a href={`tel:${value.replace(/\s/g, '')}`} dir="ltr" className={className}>{site.phoneDisplay || value}</a>
  return <span className={className}>{value}</span>
}
