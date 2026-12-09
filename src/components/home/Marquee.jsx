import { services } from '../../data/services'
import { useI18n } from '../../i18n'

// Decorative ticker of the seven services (duplicated content is hidden from assistive tech).
export default function Marquee() {
  const { t } = useI18n()
  const items = services.map((s) => t(`services.items.${s.key}.title`))
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...items, ...items].map((label, i) => (
          <span className="marquee__item" key={i}>{label}<i className="marquee__dot" /></span>
        ))}
      </div>
    </div>
  )
}
