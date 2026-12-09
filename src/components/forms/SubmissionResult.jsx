import { useState } from 'react'
import { Check, Copy, Mail, RotateCcw, Info } from 'lucide-react'
import Button from '../ui/Button'
import { useI18n } from '../../i18n'
import { site, contactValue } from '../../config/site'

// Honest result states: 'sent' (service received it), 'mailto' (email draft opened), 'demo' (nothing was sent).
export default function SubmissionResult({ mode, mailto, summary, onReset, resetLabel }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard unavailable */ }
  }
  const Icon = mode === 'demo' ? Info : Check
  return (
    <div className={`result result--${mode}`} role="status" aria-live="polite">
      <span className="result__icon"><Icon size={28} aria-hidden="true" /></span>
      <h2>{t(`forms.result.${mode}.title`)}</h2>
      <p className="muted">{t(`forms.result.${mode}.text`, { email: contactValue('email').text })}</p>
      <div className="result__actions">
        {mode === 'mailto' && <Button href={mailto} iconEnd={<Mail size={16} />}>{t('forms.result.open')}</Button>}
        {mode !== 'sent' && <Button variant="outline" onClick={copy} iconEnd={copied ? <Check size={16} /> : <Copy size={16} />}>{copied ? t('forms.result.copied') : t('forms.result.copy')}</Button>}
        <Button variant="ghost" onClick={onReset} iconEnd={<RotateCcw size={16} />}>{resetLabel}</Button>
      </div>
    </div>
  )
}
