import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Compass, Rocket, Route, Wand2 } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { useI18n } from '../../i18n'

const icons = [Compass, Route, Wand2, Rocket]

export default function ProcessSection() {
  const { t } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const steps = t('home.process.steps')
  return (
    <Section tone="alt" className="process-section">
      <SectionHeading badge={t('home.process.badge')} title={t('home.process.title')} />
      <ol ref={ref} className={`process ${inView ? 'is-in' : ''}`}>
        <span className="process__line" aria-hidden="true"><span className="process__fill" /></span>
        {steps.map((step, i) => {
          const Icon = icons[i]
          return (
            <li key={step.title} className="process__step" style={{ '--i': i }}>
              <span className="process__node"><Icon size={22} aria-hidden="true" /></span>
              <span className="process__num" aria-hidden="true">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p className="muted small">{step.text}</p>
              <span className="process__tag">{step.tag}</span>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
