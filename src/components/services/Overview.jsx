import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BarChart3, Check, Layers, Palette } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Reveal from '../ui/Reveal'
import GlowBackground from '../ui/GlowBackground'
import { LogoMark } from '../brand/Logo'
import FitStage from './FitStage'
import ServiceScene from './Scenes'
import { requestPath } from './Sections'
import { services } from '../../data/services'
import { servicePages } from '../../data/servicePages'
import { useI18n } from '../../i18n'

const EASE = [0.22, 1, 0.36, 1]
const arrow = (s = 18) => <ArrowRight size={s} className="flip-rtl" />
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }

/* Orbiting map of the seven services: every node is a working link */
function Orbit() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const R = 168, C = 230
  return (
    <div className="orbit-wrap">
      <FitStage w={460} h={460} className="orbit">
        <div className="orbit__core" aria-hidden="true"><LogoMark className="orbit__logo" /></div>
        <div className="orbit__ring">
          <svg viewBox="0 0 460 460" className="orbit__svg" aria-hidden="true">
            <circle cx={C} cy={C} r={R} className="orbit__path" />
            {services.map((s, i) => {
              const a = (i / services.length) * Math.PI * 2 - Math.PI / 2
              return <motion.line key={s.slug} x1={C} y1={C} x2={C + R * Math.cos(a)} y2={C + R * Math.sin(a)} className="orbit__spoke"
                initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5 + i * 0.1, duration: 0.9, ease: EASE }} />
            })}
          </svg>
          {services.map((s, i) => {
            const a = (i / services.length) * Math.PI * 2 - Math.PI / 2
            const Icon = s.icon
            const label = t(`services.items.${s.key}.title`)
            return (
              <Link key={s.slug} to={`/services/${s.slug}`} className="orbit__node" aria-label={label}
                style={{ left: C + R * Math.cos(a) - 30, top: C + R * Math.sin(a) - 30, '--sv-accent': servicePages[s.key].accent, '--sv-accent2': servicePages[s.key].accent2 }}>
                <span className="orbit__node-in"><span className="orbit__icon"><Icon size={24} aria-hidden="true" /></span><span className="orbit__label">{label}</span></span>
              </Link>
            )
          })}
        </div>
      </FitStage>
      <p className="orbit__hint muted small">{t('servicesPage.hero.hint')}</p>
    </div>
  )
}

export function ServicesHero() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  return (
    <header className="sh sh--split sh--overview">
      <GlowBackground />
      <Container className="sh__inner">
        <motion.div className="sh__copy" initial={reduce ? 'show' : 'hidden'} animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
          <motion.div variants={item}><Badge>{t('servicesPage.hero.badge')}</Badge></motion.div>
          <motion.h1 variants={item} className="text-gradient">{t('servicesPage.hero.title')}</motion.h1>
          <motion.p className="lead" variants={item}>{t('servicesPage.hero.text')}</motion.p>
          <motion.div className="sh__actions" variants={item}>
            <Button to="/request-service" size="lg" iconEnd={arrow()}>{t('servicesPage.hero.primary')}</Button>
            <Button href="#all-services" variant="outline" size="lg">{t('servicesPage.hero.secondary')}</Button>
          </motion.div>
        </motion.div>
        <div className="sh__visual"><Orbit /></div>
      </Container>
    </header>
  )
}

export function IntegratedIntro() {
  const { t } = useI18n()
  const icons = [Layers, Palette, BarChart3]
  const points = t('servicesPage.intro.points')
  return (
    <Section className="ov-intro">
      <div className="ov-intro__grid">
        <Reveal className="ov-intro__copy">
          <Badge>{t('servicesPage.intro.badge')}</Badge>
          <h2>{t('servicesPage.intro.title')}</h2>
          <p className="lead">{t('servicesPage.intro.text')}</p>
        </Reveal>
        <ol className="ov-intro__list">
          {points.map((p, i) => { const Icon = icons[i]; return (
            <li key={p.t}><Reveal delay={i * 0.1} className="ov-intro__item"><span className="sv-ico"><Icon size={22} aria-hidden="true" /></span><div><h3>{p.t}</h3><p className="muted small">{p.d}</p></div></Reveal></li>
          ) })}
        </ol>
      </div>
    </Section>
  )
}

/* Seven presentations, each with its own accent colour and illustration */
export function ServiceRows() {
  const { t } = useI18n()
  return (
    <section id="all-services" className="sr">
      <Container>
        <SectionHeading badge={t('servicesPage.list.badge')} title={t('servicesPage.list.title')} />
        {services.map((s, i) => {
          const cfg = servicePages[s.key]
          const Icon = s.icon
          const base = `services.items.${s.key}`
          return (
            <article key={s.slug} className={`sr__row ${i % 2 ? 'is-flip' : ''}`} style={{ '--sv-accent': cfg.accent, '--sv-accent2': cfg.accent2 }}>
              <Reveal className="sr__copy">
                <div className="sr__top"><span className="sr__num" dir="ltr">0{i + 1}</span><span className="sv-ico"><Icon size={22} aria-hidden="true" /></span></div>
                <h3 className="sr__title">{t(`${base}.title`)}</h3>
                <p className="sr__tag">{t(`servicePages.${s.key}.tagline`)}</p>
                <p className="muted">{t(`${base}.long`)}</p>
                <div className="sr__benefits">
                  <span className="small">{t('servicesPage.list.benefits')}</span>
                  <ul>{t(`${base}.points`).map((p) => <li key={p}><Check size={14} aria-hidden="true" />{p}</li>)}</ul>
                </div>
                <div className="sr__actions">
                  <Button to={`/services/${s.slug}`} variant="outline" iconEnd={arrow(16)}>{t('servicesPage.list.view')}<span className="visually-hidden">: {t(`${base}.title`)}</span></Button>
                  <Button to={requestPath(s.slug)} variant="ghost">{t('servicesPage.list.request')}<span className="visually-hidden">: {t(`${base}.title`)}</span></Button>
                </div>
              </Reveal>
              <div className="sr__visual"><ServiceScene serviceKey={s.key} still /></div>
            </article>
          )
        })}
      </Container>
    </section>
  )
}

export function ConsultationSection() {
  const { t } = useI18n()
  return (
    <section className="cta-section">
      <Container>
        <Reveal>
          <div className="cta cta--consult">
            <div className="cta__grid" aria-hidden="true" />
            <div className="consult__copy">
              <Badge>{t('servicesPage.consult.badge')}</Badge>
              <h2>{t('servicesPage.consult.title')}</h2>
              <p className="lead">{t('servicesPage.consult.text')}</p>
              <Button to="/request-service" variant="light" size="lg" iconEnd={arrow()}>{t('servicesPage.consult.button')}</Button>
            </div>
            <div className="consult__pick">
              <span className="small">{t('servicesPage.consult.pick')}</span>
              <ul>{services.map((s) => { const Icon = s.icon; return (
                <li key={s.slug}><Link to={requestPath(s.slug)}><Icon size={16} aria-hidden="true" />{t(`services.items.${s.key}.title`)}<ArrowUpRight size={15} className="flip-rtl" aria-hidden="true" /></Link></li>
              ) })}</ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
