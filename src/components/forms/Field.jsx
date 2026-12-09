import { useI18n } from '../../i18n'

// Labelled input / select / textarea with accessible, translated error messages.
export default function Field({ id, label, error, hint, as = 'input', children, className = '', ...props }) {
  const { t } = useI18n()
  const Tag = as
  const describedBy = [error && `${id}-e`, hint && `${id}-h`].filter(Boolean).join(' ') || undefined
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} {...props}>{children}</Tag>
      {hint && <span className="field__hint" id={`${id}-h`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-e`} role="alert">{t(`forms.errors.${error}`)}</span>}
    </div>
  )
}
