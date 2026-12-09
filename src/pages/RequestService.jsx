import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, HelpCircle, Send } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Field from '../components/forms/Field'
import ChoiceChips from '../components/forms/ChoiceChips'
import SubmissionResult from '../components/forms/SubmissionResult'
import useSubmission from '../hooks/useSubmission'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { services } from '../data/services'
import { buildSummary } from '../lib/submissions'
import { email, futureDate, minLength, phone, required, runRules } from '../lib/validators'
import { useI18n } from '../i18n'
import { site } from '../config/site'

const empty = { name: '', email: '', phone: '', company: '', service: '', budget: '', startPref: '', startDate: '', description: '' }
const stepRules = [
  { name: (v) => (String(v).trim().length >= 2 ? '' : 'required'), email, phone, company: required },
  { service: (v) => (v ? '' : 'choose'), budget: (v) => (v ? '' : 'choose'), startPref: (v) => (v ? '' : 'choose') },
  { description: minLength(20) },
]
const budgetKeys = ['unsure', 'lt500', 'r1', 'r2', 'r3']
const startKeys = ['asap', 'month', 'quarter', 'flexible', 'date']
const today = () => new Date().toISOString().slice(0, 10)

// Multi-step Request Service flow. All submissions go through src/lib/submissions.js (integration layer).
export default function RequestService() {
  const { t, lang } = useI18n()
  useDocumentTitle('request.badge')
  const [params] = useSearchParams()
  const fromUrl = services.find((s) => s.slug === params.get('service'))?.slug || ''
  const [step, setStep] = useState(0)
  const [values, setValues] = useState({ ...empty, service: fromUrl })
  const [errors, setErrors] = useState({})
  const sub = useSubmission()
  const headingRef = useRef(null)

  useEffect(() => { if (fromUrl) setValues((v) => ({ ...v, service: fromUrl })) }, [fromUrl])
  useEffect(() => { headingRef.current?.focus({ preventScroll: true }) }, [step])

  const f = (k) => t(`request.fields.${k}`)
  const set = (k) => (e) => change(k, e.target.value)
  const change = (k, v) => { setValues((s) => ({ ...s, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: '' })) }

  const selected = services.find((s) => s.slug === values.service)
  const serviceName = selected ? t(`services.items.${selected.key}.title`) : values.service === 'advice' ? t('request.advice') : ''
  const budgetLabel = values.budget ? t(`request.budget.${values.budget}`, { c: site.currency }) : ''
  const startLabel = values.startPref === 'date' ? values.startDate : values.startPref ? t(`request.startOptions.${values.startPref}`) : ''

  const rulesFor = (s) => {
    const r = { ...stepRules[s] }
    if (s === 1 && values.startPref === 'date') r.startDate = futureDate
    return r
  }
  const validate = (s) => {
    const found = runRules(values, rulesFor(s))
    setErrors(found)
    if (Object.keys(found).length) setTimeout(() => document.querySelector('.rq-form [aria-invalid="true"]')?.focus?.(), 0)
    return Object.keys(found).length === 0
  }
  const next = () => { if (validate(step)) setStep(step + 1) }
  const back = () => { setErrors({}); setStep(step - 1) }

  const summary = buildSummary(t('request.summaryTitle'), [
    [f('name'), values.name], [f('email'), values.email], [f('phone'), values.phone], [f('company'), values.company],
    [f('service'), serviceName], [f('budget'), budgetLabel], [f('start'), startLabel], [f('description'), values.description],
  ])
  const onSubmit = (e) => {
    e.preventDefault()
    if (step < 2) return next()
    for (let s = 0; s < 3; s += 1) { if (!validate(s)) { setStep(s); return } }
    sub.submit({
      type: 'service-request', subject: t('request.mailSubject', { service: serviceName }), summary, language: lang,
      fields: { ...values, serviceName, budgetLabel, startLabel },
    })
  }
  const reset = () => { sub.reset(); setStep(0) }

  const serviceOptions = [...services.map((s) => ({ value: s.slug, label: t(`services.items.${s.key}.title`), icon: s.icon })), { value: 'advice', label: t('request.advice'), icon: HelpCircle }]
  const loading = sub.status === 'loading'
  const total = 3

  return (
    <>
      <PageHero badge={t('request.badge')} title={t('request.title')} subtitle={t('request.subtitle')} />
      <Section className="rq">
        <div className="rq__grid">
          {sub.status === 'success' ? (
            <SubmissionResult mode={sub.mode} mailto={sub.mailto} summary={summary} onReset={reset} resetLabel={t('request.again')} />
          ) : (
            <form className="rq-form" onSubmit={onSubmit} noValidate>
              <ol className="stepper" aria-label={t('request.stepOf', { n: step + 1, total })}>
                {t('request.steps').map((label, i) => (
                  <li key={label} className={`stepper__item ${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`} aria-current={i === step ? 'step' : undefined}>
                    <span className="stepper__dot">{i < step ? <Check size={14} aria-hidden="true" /> : i + 1}</span><span className="stepper__label">{label}</span>
                  </li>
                ))}
                <span className="stepper__line" aria-hidden="true"><span style={{ transform: `scaleX(${step / (total - 1)})` }} /></span>
              </ol>

              <div className="rq-form__step">
                <p className="small muted">{t('request.stepOf', { n: step + 1, total })}</p>
                <h2 ref={headingRef} tabIndex={-1}>{t(`request.heading.${step}`)}</h2>

                {step === 0 && (
                  <>
                    <div className="form__two">
                      <Field id="rq-name" label={f('name')} value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
                      <Field id="rq-email" label={f('email')} type="email" dir="ltr" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                    </div>
                    <div className="form__two">
                      <Field id="rq-phone" label={f('phone')} type="tel" dir="ltr" hint={t('request.hints.phone')} value={values.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" inputMode="tel" />
                      <Field id="rq-company" label={f('company')} value={values.company} onChange={set('company')} error={errors.company} autoComplete="organization" />
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <ChoiceChips name="service" variant="tiles" legend={f('service')} options={serviceOptions} value={values.service} onChange={(v) => change('service', v)} error={errors.service} />
                    <ChoiceChips name="budget" legend={f('budget')} options={budgetKeys.map((k) => ({ value: k, label: t(`request.budget.${k}`, { c: site.currency }) }))} value={values.budget} onChange={(v) => change('budget', v)} error={errors.budget} />
                    <ChoiceChips name="startPref" legend={f('start')} options={startKeys.map((k) => ({ value: k, label: t(`request.startOptions.${k}`) }))} value={values.startPref} onChange={(v) => change('startPref', v)} error={errors.startPref} />
                    {values.startPref === 'date' && <Field id="rq-date" type="date" label={f('startDate')} min={today()} value={values.startDate} onChange={set('startDate')} error={errors.startDate} />}
                  </>
                )}

                {step === 2 && (
                  <Field id="rq-desc" as="textarea" rows={8} label={f('description')} hint={t('request.hints.description')} value={values.description} onChange={set('description')} error={errors.description} />
                )}

                {sub.status === 'error' && <p className="field__error" role="alert">{t('forms.error')}</p>}

                <div className="rq-form__nav">
                  {step > 0 && <button type="button" className="btn btn--outline btn--md" onClick={back} disabled={loading}><span className="btn__icon" aria-hidden="true"><ArrowLeft size={16} className="flip-rtl" /></span><span>{t('request.back')}</span></button>}
                  <button type="submit" className="btn btn--primary btn--lg" disabled={loading} aria-busy={loading}>
                    <span>{step < total - 1 ? t('request.next') : loading ? t('request.submitting') : t('request.submit')}</span>
                    <span className="btn__icon" aria-hidden="true">{step < total - 1 ? <ArrowRight size={18} className="flip-rtl" /> : <Send size={16} className="flip-rtl" />}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          <aside className="rq__aside">
            <h2>{t('request.summary.title')}</h2>
            <dl className="rq-sum">
              {[['service', serviceName], ['budget', budgetLabel], ['start', startLabel]].map(([k, v]) => (
                <div key={k}><dt>{f(k)}</dt><dd className={v ? '' : 'muted'}>{v || t('request.summary.empty')}</dd></div>
              ))}
            </dl>
            {selected && <Link to={`/services/${selected.slug}`} className="rq__service"><selected.icon size={20} aria-hidden="true" /><span>{serviceName}</span><ArrowRight size={16} className="flip-rtl" aria-hidden="true" /></Link>}
            <h2>{t('request.aside.title')}</h2>
            <ol>{t('request.aside.steps').map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol>
          </aside>
        </div>
      </Section>
    </>
  )
}
