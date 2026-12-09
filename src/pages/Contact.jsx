import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react'
import Container from '../components/ui/Container'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Reveal from '../components/ui/Reveal'
import GlowBackground from '../components/ui/GlowBackground'
import Accordion from '../components/ui/Accordion'
import ContactValue from '../components/ui/ContactValue'
import Field from '../components/forms/Field'
import SubmissionResult from '../components/forms/SubmissionResult'
import useSubmission from '../hooks/useSubmission'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { buildSummary } from '../lib/submissions'
import { email, minLength, required, runRules } from '../lib/validators'
import { useI18n } from '../i18n'
import { site } from '../config/site'

const EASE = [0.22, 1, 0.36, 1]
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }
const socialIcons = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin, youtube: Youtube }
const rules = { name: (v) => (String(v).trim().length >= 2 ? '' : 'required'), email, message: minLength(10) }
const initial = { name: '', email: '', topic: 'general', message: '' }

function ContactForm() {
  const { t, lang } = useI18n()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const sub = useSubmission()
  const f = (k) => t(`contact.form.${k}`)
  const set = (k) => (e) => { setValues({ ...values, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: '' }) }
  const topicLabel = t(`contact.form.topics.${values.topic}`)
  const summary = buildSummary(t('contact.form.title'), [[f('topic'), topicLabel], [f('name'), values.name], [f('email'), values.email], [f('message'), values.message]])

  const onSubmit = (e) => {
    e.preventDefault()
    const found = runRules(values, rules)
    setErrors(found)
    if (Object.keys(found).length) { setTimeout(() => document.querySelector('.cform [aria-invalid="true"]')?.focus(), 0); return }
    sub.submit({ type: 'contact', subject: `${t('contact.title')}: ${topicLabel}`, fields: values, summary, language: lang })
  }
  const reset = () => { setValues(initial); setErrors({}); sub.reset() }

  if (sub.status === 'success') return <SubmissionResult mode={sub.mode} mailto={sub.mailto} summary={summary} onReset={reset} resetLabel={f('again')} />
  return (
    <form className="form cform" onSubmit={onSubmit} noValidate>
      <div className="form__two">
        <Field id="cf-name" label={f('name')} value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field id="cf-email" label={f('email')} type="email" dir="ltr" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      </div>
      <Field id="cf-topic" as="select" label={f('topic')} value={values.topic} onChange={set('topic')}>
        {Object.keys(t('contact.form.topics')).map((k) => <option key={k} value={k}>{t(`contact.form.topics.${k}`)}</option>)}
      </Field>
      <Field id="cf-message" as="textarea" rows={6} label={f('message')} value={values.message} onChange={set('message')} error={errors.message} />
      {sub.status === 'error' && <p className="field__error" role="alert">{t('forms.error')}</p>}
      <button type="submit" className="btn btn--primary btn--lg" disabled={sub.status === 'loading'} aria-busy={sub.status === 'loading'}>
        <span>{sub.status === 'loading' ? f('sending') : f('send')}</span>
        <span className="btn__icon" aria-hidden="true"><Send size={16} className="flip-rtl" /></span>
      </button>
    </form>
  )
}

export default function Contact() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  useDocumentTitle('contact.title')
  const rows = [['email', Mail, 'info.email'], ['phone', Phone, 'info.phone'], ['address', MapPin, 'info.office']]
  return (
    <>
      <header className="ct-hero">
        <GlowBackground />
        <Container className="ct-hero__inner">
          <motion.div className="ct-hero__copy" initial={reduce ? 'show' : 'hidden'} animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
            <motion.div variants={item}><Badge>{t('contact.hero.badge')}</Badge></motion.div>
            <motion.h1 variants={item} className="text-gradient">{t('contact.hero.title')}</motion.h1>
            <motion.p className="lead" variants={item}>{t('contact.hero.text')}</motion.p>
            <motion.div className="sh__actions" variants={item}>
              <Button href="#message" size="lg" iconEnd={<Send size={16} className="flip-rtl" />}>{t('contact.hero.message')}</Button>
              <Button to="/request-service" variant="outline" size="lg" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('contact.hero.request')}</Button>
            </motion.div>
          </motion.div>
        </Container>
      </header>

      <Section className="ct-main" id="message">
        <div className="ct-main__grid">
          <Reveal className="ct-info">
            <Badge>{t('contact.info.badge')}</Badge>
            <h2>{t('contact.info.title')}</h2>
            <ul className="ct-info__list">
              {rows.map(([field, Icon, key]) => (
                <li key={field}><span className="sv-ico"><Icon size={20} aria-hidden="true" /></span><div><span className="small muted">{t(`contact.${key}`)}</span><ContactValue field={field} className="ct-info__value" /></div></li>
              ))}
              <li><span className="sv-ico"><Globe size={20} aria-hidden="true" /></span><div><span className="small muted">{t('contact.info.languages')}</span><span className="ct-info__value">{t('contact.info.languagesValue')}</span></div></li>
            </ul>
            <div className="ct-social">
              <span className="small muted">{t('contact.info.follow')}</span>
              <div className="footer__social">
                {site.socials.map(({ id, label, href, placeholder }) => { const Icon = socialIcons[id]; return Icon ? (
                  <a key={id} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={placeholder ? `${label}: ${t('contact.info.placeholderLink')}` : label}><Icon size={18} aria-hidden="true" /></a>
                ) : null })}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="ct-form">
            <h2>{t('contact.form.title')}</h2>
            <p className="muted">{t('contact.form.text')}</p>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      <section className="cta-section">
        <Container>
          <Reveal>
            <div className="mans">
              <div className="mans__radar" aria-hidden="true"><i /><i /><i /><MapPin size={28} /></div>
              <div className="mans__copy">
                <div className="mans__tags"><Badge>{t('contact.office.badge')}</Badge><span className="demo-tag">{t('contact.office.tag')}</span></div>
                <h2>{t('contact.office.title')}</h2>
                <p className="lead">{t('contact.office.text')}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="alt">
        <div className="sx-split">
          <SectionHeading badge={t('contact.faq.badge')} title={t('contact.faq.title')} />
          <Accordion items={t('contact.faq.items')} idPrefix="cfaq" />
        </div>
      </Section>
    </>
  )
}
