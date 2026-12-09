import { Cpu, Layers, Lightbulb, Target, TrendingUp } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useI18n } from '../../i18n'

const icons = [Layers, Lightbulb, Cpu, Target, TrendingUp]

export default function WhySection() {
  const { t } = useI18n()
  const items = t('home.why.items')
  return (
    <Section className="why">
      <SectionHeading badge={t('home.why.badge')} title={t('home.why.title')} text={t('home.why.text')} />
      <ul className="why__grid">
        {items.map((item, i) => {
          const Icon = icons[i]
          return (
            <li key={item.title} className="why__item">
              <Reveal delay={i * 0.07}>
                <span className="why__icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p className="muted small">{item.text}</p>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
