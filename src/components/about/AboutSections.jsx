import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Eye, Globe, MapPin, Rocket, Sparkles, Target } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Reveal from '../ui/Reveal'
import GlowBackground from '../ui/GlowBackground'
import { LogoMark } from '../brand/Logo'
import { services } from '../../data/services'
import { servicePages } from '../../data/servicePages'
import { useI18n } from '../../i18n'

const EASE = [0.22, 1, 0.36, 1]
const arrow = (s = 18) => <ArrowRight size={s} className="flip-rtl" />
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }

export function AboutHero() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const pillars = t('about.hero.pillars')
  return (
    <header className="ab-hero">
      <GlowBackground />
      <span className="ab-hero__mark" aria-hidden="true">VISIONOVA</span>
      <Container className="ab-hero__inner">
        <motion.div className="ab-hero__copy" initial={reduce ? 'show' : 'hidden'} animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
          <motion.div variants={item}><Badge>{t('about.hero.badge')}</Badge></motion.div>
          <motion.h1 variants={item} className="text-gradient">{t('about.hero.title')}</motion.h1>
          <motion.p className="lead" variants={item}>{t('about.hero.text')}</motion.p>
          <motion.div className="sh__actions" variants={item}>
            <Button to="/request-service" size="lg" iconEnd={arrow()}>{t('about.hero.primary')}</Button>
            <Button to="/services" variant="outline" size="lg">{t('about.hero.secondary')}</Button>
          </motion.div>
        </motion.div>
        <div className="ab-orbit" aria-hidden="true">
          <motion.span className="ab-orbit__core" initial={reduce ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: EASE }}><LogoMark className="ab-orbit__logo" /></motion.span>
          {pillars.map((p, i) => (
            <motion.span key={p} className={`ab-orbit__pill ab-orbit__pill--${i}`} initial={reduce ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.2, duration: 0.7, ease: EASE }}>{p}</motion.span>
          ))}
          <span className="ab-orbit__ring" /><span className="ab-orbit__ring ab-orbit__ring--2" />
          <span className="ab-orbit__foot">{t('about.hero.measured')}</span>
        </div>
      </Container>
    </header>
  )
}

export function AboutIntro() {
  const { t } = useI18n()
  return (
    <Section>
      <div className="ab-intro">
        <Reveal><Badge>{t('about.intro.badge')}</Badge><h2>{t('about.intro.title')}</h2></Reveal>
        <Reveal delay={0.1} className="ab-intro__text"><p className="lead">{t('about.intro.text')}</p><p className="muted">{t('about.intro.text2')}</p></Reveal>
      </div>
    </Section>
  )
}

export function AboutStory() {
  const { t } = useI18n()
  const chapters = t('about.story.chapters')
  return (
    <Section tone="alt" className="ab-story">
      <div className="ab-story__grid">
        <div className="ab-story__side">
          <SectionHeading badge={t('about.story.badge')} title={t('about.story.title')} />
          <blockquote className="ab-quote">{t('about.story.quote')}</blockquote>
        </div>
        <ol className="ab-story__list">
          {chapters.map((c, i) => (
            <li key={c.t}><Reveal delay={i * 0.08} className="ab-chapter"><span className="ab-chapter__n" dir="ltr">0{i + 1}</span><div><h3>{c.t}</h3><p className="muted">{c.d}</p></div></Reveal></li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function VisionMission() {
  const { t } = useI18n()
  return (
    <Section className="ab-vm">
      <div className="ab-vm__grid">
        {[['vision', Eye], ['mission', Target]].map(([k, Icon], i) => (
          <Reveal key={k} delay={i * 0.1} className="ab-vm__panel">
            <span className="ab-vm__icon"><Icon size={26} aria-hidden="true" /></span>
            <h2>{t(`about.vm.${k}`)}</h2>
            <p>{t(`about.vm.${k}Text`)}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Values() {
  const { t } = useI18n()
  return (
    <Section tone="alt">
      <SectionHeading badge={t('about.values.badge')} title={t('about.values.title')} />
      <ul className="ab-values">
        {t('about.values.items').map((v, i) => (
          <li key={v.t}><Reveal delay={(i % 2) * 0.08} className="ab-value"><span className="ab-value__n" dir="ltr">0{i + 1}</span><h3>{v.t}</h3><p className="muted">{v.d}</p></Reveal></li>
        ))}
      </ul>
    </Section>
  )
}

export function Expertise() {
  const { t } = useI18n()
  return (
    <Section>
      <SectionHeading badge={t('about.expertise.badge')} title={t('about.expertise.title')} text={t('about.expertise.text')} />
      <ul className="ab-exp">
        {services.map((s, i) => {
          const Icon = s.icon
          const cfg = servicePages[s.key]
          return (
            <li key={s.slug}><Reveal delay={i * 0.05}>
              <Link to={`/services/${s.slug}`} className="ab-exp__link" style={{ '--sv-accent': cfg.accent, '--sv-accent2': cfg.accent2 }}>
                <Icon size={20} aria-hidden="true" /><span>{t(`services.items.${s.key}.title`)}</span><ArrowUpRight size={16} className="flip-rtl" aria-hidden="true" />
              </Link>
            </Reveal></li>
          )
        })}
      </ul>
    </Section>
  )
}

// Statements brighten one after another as the visitor scrolls
function Statement({ progress, index, total, children }) {
  const start = index / total, end = (index + 1) / total
  const opacity = useTransform(progress, [start - 0.1, start + 0.05, end - 0.05, end + 0.1], [0.5, 1, 1, 0.5])
  return <motion.li style={{ '--o': opacity }} className="ab-phil__item">{children}</motion.li>
}
export function Philosophy() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 40%'] })
  const items = t('about.philosophy.items')
  return (
    <Section tone="alt" className="ab-phil">
      <SectionHeading badge={t('about.philosophy.badge')} title={t('about.philosophy.title')} />
      <ol ref={ref} className="ab-phil__list">
        {items.map((it, i) => {
          const inner = <><span className="ab-phil__n" dir="ltr">0{i + 1}</span><div><h3>{it.t}</h3><p className="muted">{it.d}</p></div></>
          return reduce
            ? <li key={it.t} className="ab-phil__item">{inner}</li>
            : <Statement key={it.t} progress={scrollYProgress} index={i} total={items.length}>{inner}</Statement>
        })}
      </ol>
    </Section>
  )
}

export function Future() {
  const { t } = useI18n()
  const icons = [MapPin, Rocket, Sparkles, Globe]
  return (
    <Section>
      <SectionHeading badge={t('about.future.badge')} title={t('about.future.title')} text={t('about.future.text')} />
      <ul className="ab-future">
        {t('about.future.items').map((f, i) => {
          const Icon = icons[i]
          return (
            <li key={f.t} className={i === 0 ? 'is-next' : ''}><Reveal delay={i * 0.08}>
              <span className="ab-future__icon"><Icon size={22} aria-hidden="true" />{i === 0 && <i className="ab-future__ping" />}</span>
              {f.tag && <span className="ab-future__tag">{f.tag}</span>}
              <h3>{f.t}</h3><p className="muted small">{f.d}</p>
            </Reveal></li>
          )
        })}
      </ul>
    </Section>
  )
}

export function AboutCta() {
  const { t } = useI18n()
  return (
    <section className="cta-section">
      <Container>
        <Reveal>
          <div className="cta">
            <div className="cta__grid" aria-hidden="true" />
            <h2>{t('about.cta.title')}</h2>
            <p className="lead">{t('about.cta.text')}</p>
            <div className="sh__actions" style={{ justifyContent: 'center' }}>
              <Button to="/request-service" variant="light" size="lg" iconEnd={arrow()}>{t('about.cta.primary')}</Button>
              <Button to="/contact" variant="outline" size="lg">{t('about.cta.secondary')}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
