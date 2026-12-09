import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { services } from '../../data/services'
import { useI18n } from '../../i18n'

export default function ServicesSection() {
  const { t } = useI18n()
  const [active, setActive] = useState(0)
  const current = services[active]
  const CurrentIcon = current.icon
  const base = `services.items.${current.key}`

  return (
    <Section id="services" tone="alt" className="svc">
      <SectionHeading badge={t('home.services.badge')} title={t('home.services.title')} text={t('home.services.text')} />
      <div className="svc__layout">
        <Reveal>
          <ul className="svc__list">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className={`svc__row ${i === active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                    <span className="svc__icon"><Icon size={22} aria-hidden="true" /></span>
                    <span className="svc__text">
                      <span className="svc__name">{t(`services.items.${s.key}.title`)}</span>
                      <span className="svc__short">{t(`services.items.${s.key}.short`)}</span>
                    </span>
                    <ArrowUpRight size={20} className="svc__arrow flip-rtl" aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <aside className="svc__panel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={current.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }}>
              <span className="svc__panel-icon"><CurrentIcon size={34} aria-hidden="true" /></span>
              <h3>{t(`${base}.title`)}</h3>
              <p className="muted">{t(`${base}.long`)}</p>
              <ul className="svc__points">
                {t(`${base}.points`).map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}
              </ul>
              <Button to={`/services/${current.slug}`} variant="outline" size="sm" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('home.services.learn')}<span className="visually-hidden">: {t(`${base}.title`)}</span></Button>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
      <div className="svc__all"><Button to="/services" variant="ghost" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('home.services.all')}</Button></div>
    </Section>
  )
}
