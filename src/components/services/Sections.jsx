import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, CircleSlash, Minus, Plus } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Reveal from '../ui/Reveal'
import GlowBackground from '../ui/GlowBackground'
import ServiceScene from './Scenes'
import { tileRegistry } from './Tiles'
import { services } from '../../data/services'
import { useI18n } from '../../i18n'

const EASE = [0.22, 1, 0.36, 1]
export const requestPath = (slug) => `/request-service?service=${slug}`
const arrow = (s = 18) => <ArrowRight size={s} className="flip-rtl" />

/* ---------- Hero (three layout variants: split / reverse / center) ---------- */
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }

export function ServiceHero({ k, cfg, service, copy }) {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const Icon = service.icon
  return (
    <header className={`sh sh--${cfg.hero}`}>
      <GlowBackground />
      <Container className="sh__inner">
        <motion.div className="sh__copy" initial={reduce ? 'show' : 'hidden'} animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
          <motion.div variants={item}><span className="badge sv-badge"><Icon size={15} aria-hidden="true" />{t(`services.items.${k}.title`)}</span></motion.div>
          <motion.h1 variants={item}>{copy.tagline}</motion.h1>
          <motion.p className="lead" variants={item}>{t(`services.items.${k}.short`)}</motion.p>
          <motion.div className="sh__actions" variants={item}>
            <Button to={requestPath(service.slug)} size="lg" iconEnd={arrow()}>{t('sp.requestService')}</Button>
            <Button to="/services" variant="outline" size="lg">{t('sp.allServices')}</Button>
          </motion.div>
        </motion.div>
        <div className="sh__visual"><ServiceScene serviceKey={k} /></div>
      </Container>
    </header>
  )
}

/* ---------- Introduction ---------- */
export function ServiceIntro({ k, copy }) {
  const { t } = useI18n()
  return (
    <Section className="sx-intro">
      <div className="sx-intro__grid">
        <Reveal><Badge>{t('sp.intro.badge')}</Badge><p className="sx-intro__text">{copy.intro}</p></Reveal>
        <Reveal delay={0.1} className="sx-intro__aside">
          <h2>{t('sp.intro.included')}</h2>
          <ul className="svc__points">{t(`services.items.${k}.points`).map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}</ul>
        </Reveal>
      </div>
    </Section>
  )
}

/* ---------- Problems (rows / split / columns) ---------- */
function Problems({ variant, items }) {
  if (variant === 'rows') return (
    <ol className="pb-rows">{items.map((p, i) => (
      <li key={p.t}><Reveal delay={i * 0.08} className="pb-rows__item"><span className="pb-rows__n" aria-hidden="true">0{i + 1}</span><h3>{p.t}</h3><p className="muted">{p.d}</p></Reveal></li>
    ))}</ol>
  )
  if (variant === 'columns') return (
    <ul className="pb-cols">{items.map((p, i) => (
      <li key={p.t}><Reveal delay={i * 0.08}><span className="sv-ico"><CircleSlash size={24} aria-hidden="true" /></span><h3>{p.t}</h3><p className="muted small">{p.d}</p></Reveal></li>
    ))}</ul>
  )
  return (
    <ul className="pb-split">{items.map((p, i) => (
      <li key={p.t}><Reveal delay={i * 0.08} className="pb-split__item"><CircleSlash size={22} aria-hidden="true" /><div><h3>{p.t}</h3><p className="muted">{p.d}</p></div></Reveal></li>
    ))}</ul>
  )
}
export function ProblemsSection({ cfg, copy }) {
  const { t } = useI18n()
  const v = cfg.variants.problems
  return (
    <Section tone="alt" className={`sx-problems sx-problems--${v}`}>
      <div className={v === 'split' ? 'sx-split' : ''}>
        <SectionHeading badge={t('sp.problems.badge')} title={t('sp.problems.title')} />
        <Problems variant={v} items={copy.problems} />
      </div>
    </Section>
  )
}

/* ---------- Includes (grid / tabs / checklist) ---------- */
function Includes({ variant, items, icons }) {
  const [active, setActive] = useState(0)
  if (variant === 'grid') return (
    <ul className="inc-grid">{items.map((it, i) => { const Icon = icons[i]; return (
      <li key={it.t}><Reveal delay={i * 0.06}><span className="sv-ico"><Icon size={22} aria-hidden="true" /></span><h3>{it.t}</h3><p className="muted small">{it.d}</p></Reveal></li>
    ) })}</ul>
  )
  if (variant === 'checklist') return (
    <ul className="inc-check">{items.map((it, i) => (
      <li key={it.t}><Reveal delay={i * 0.05} className="inc-check__item"><span className="inc-check__tick"><Check size={15} aria-hidden="true" /></span><div><h3>{it.t}</h3><p className="muted small">{it.d}</p></div></Reveal></li>
    ))}</ul>
  )
  const Current = icons[active]
  const onTabKey = (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!dir && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (active + dir + items.length) % items.length
    setActive(next)
    document.getElementById(`inc-tab-${next}`)?.focus()
  }
  return (
    <div className="inc-tabs">
      <div className="inc-tabs__list" role="tablist" onKeyDown={onTabKey}>
        {items.map((it, i) => { const Icon = icons[i]; return (
          <button key={it.t} id={`inc-tab-${i}`} role="tab" aria-selected={i === active} aria-controls="inc-panel" tabIndex={i === active ? 0 : -1} className={`inc-tabs__tab ${i === active ? 'is-active' : ''}`} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
            <Icon size={18} aria-hidden="true" /><span>{it.t}</span>
          </button>
        ) })}
      </div>
      <div className="inc-tabs__panel" role="tabpanel" id="inc-panel" aria-labelledby={`inc-tab-${active}`}>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <span className="inc-tabs__num" dir="ltr">0{active + 1}<small>/0{items.length}</small></span>
            <span className="sv-ico sv-ico--lg"><Current size={30} aria-hidden="true" /></span>
            <h3>{items[active].t}</h3>
            <p className="muted">{items[active].d}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
export function IncludesSection({ cfg, copy }) {
  const { t } = useI18n()
  return (
    <Section className="sx-includes">
      <SectionHeading badge={t('sp.includes.badge')} title={t('sp.includes.title')} />
      <Includes variant={cfg.variants.includes} items={copy.includes} icons={cfg.includeIcons} />
    </Section>
  )
}

/* ---------- Process (horizontal timeline / scroll-driven vertical) ---------- */
function ProcessHorizontal({ steps }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  return (
    <ol ref={ref} className={`process process--sv ${inView ? 'is-in' : ''}`}>
      <span className="process__line" aria-hidden="true"><span className="process__fill" /></span>
      {steps.map((s, i) => (
        <li key={s.t} className="process__step" style={{ '--i': i }}>
          <span className="process__node"><b>{i + 1}</b></span>
          <h3>{s.t}</h3><p className="muted small">{s.d}</p>
        </li>
      ))}
    </ol>
  )
}
function ProcessVertical({ steps }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 70%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <ol ref={ref} className="pv">
      <span className="pv__line" aria-hidden="true"><motion.span className="pv__fill" style={{ scaleY: reduce ? 1 : scaleY }} /></span>
      {steps.map((s, i) => (
        <li key={s.t} className="pv__step">
          <motion.div className="pv__body" initial={reduce ? false : { opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: EASE }}>
            <h3>{s.t}</h3><p className="muted">{s.d}</p>
          </motion.div>
          <span className="pv__node" aria-hidden="true">{i + 1}</span>
        </li>
      ))}
    </ol>
  )
}
export function ProcessSection({ cfg, copy }) {
  const { t } = useI18n()
  const v = cfg.variants.process
  return (
    <Section tone="alt" className={`sx-process sx-process--${v}`}>
      <SectionHeading badge={t('sp.process.badge')} title={t('sp.process.title')} />
      {v === 'vertical' ? <ProcessVertical steps={copy.process} /> : <ProcessHorizontal steps={copy.process} />}
    </Section>
  )
}

/* ---------- Benefits (band / split) ---------- */
export function BenefitsSection({ cfg, copy }) {
  const { t } = useI18n()
  const v = cfg.variants.benefits
  return (
    <Section className={`sx-benefits sx-benefits--${v}`}>
      <div className={v === 'split' ? 'sx-split' : ''}>
        <SectionHeading badge={t('sp.benefits.badge')} title={t('sp.benefits.title')} />
        {v === 'band' ? (
          <ul className="bn-band">{copy.benefits.map((b, i) => { const Icon = cfg.benefitIcons[i]; return (
            <li key={b.t}><Reveal delay={i * 0.08}><span className="sv-ico"><Icon size={24} aria-hidden="true" /></span><h3>{b.t}</h3><p className="muted small">{b.d}</p></Reveal></li>
          ) })}</ul>
        ) : (
          <ul className="bn-rows">{copy.benefits.map((b, i) => { const Icon = cfg.benefitIcons[i]; return (
            <li key={b.t}><Reveal delay={i * 0.08} className="bn-rows__item"><span className="sv-ico"><Icon size={22} aria-hidden="true" /></span><div><h3>{b.t}</h3><p className="muted">{b.d}</p></div><ArrowUpRight size={22} className="bn-rows__arrow flip-rtl" aria-hidden="true" /></Reveal></li>
          ) })}</ul>
        )}
      </div>
    </Section>
  )
}

/* ---------- Sample deliverables (visual mockups gallery) ---------- */
export function ShowcaseSection({ cfg }) {
  const { t } = useI18n()
  return (
    <Section tone="alt" className="sx-showcase">
      <SectionHeading badge={t('sp.showcase.badge')} title={t('sp.showcase.title')} text={t('sp.showcase.note')} />
      <div className="sc">
        {cfg.showcase.map((key, i) => {
          const Tile = tileRegistry[key]
          return (
            <Reveal key={key} delay={i * 0.1} className={`sc__cell sc__cell--${i}`}>
              <div className="sc__stage"><div className="sc__tile"><Tile /></div></div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- FAQ ---------- */
export function FaqSection({ copy }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(0)
  return (
    <Section className="sx-faq">
      <div className="sx-split">
        <SectionHeading badge={t('sp.faq.badge')} title={t('sp.faq.title')} />
        <div className="faq">
          {copy.faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3><button type="button" className="faq__q" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>{isOpen ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
                </button></h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} style={{ overflow: 'hidden' }}>
                      <p className="faq__a muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Request CTA + related services ---------- */
export function ServiceCta({ service, k }) {
  const { t } = useI18n()
  const name = t(`services.items.${k}.title`)
  return (
    <section className="cta-section sx-cta">
      <Container>
        <Reveal>
          <div className="cta cta--sv">
            <div className="cta__grid" aria-hidden="true" />
            <h2>{t('sp.cta.title', { service: name })}</h2>
            <p className="lead">{t('sp.cta.text')}</p>
            <div className="cta__actions">
              <Button to={requestPath(service.slug)} variant="light" size="lg" iconEnd={arrow()}>{t('sp.requestService')}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function RelatedServices({ index }) {
  const { t } = useI18n()
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length])
  return (
    <Section className="sx-related">
      <h2 className="sx-related__title">{t('sp.related.title')}</h2>
      <ul className="rel">
        {related.map((s) => { const Icon = s.icon; return (
          <li key={s.slug}>
            <Link to={`/services/${s.slug}`} className="rel__link">
              <span className="sv-ico"><Icon size={22} aria-hidden="true" /></span>
              <span className="rel__text"><b>{t(`services.items.${s.key}.title`)}</b><span className="muted small">{t(`services.items.${s.key}.short`)}</span></span>
              <ArrowUpRight size={20} className="flip-rtl" aria-hidden="true" />
            </Link>
          </li>
        ) })}
      </ul>
    </Section>
  )
}
