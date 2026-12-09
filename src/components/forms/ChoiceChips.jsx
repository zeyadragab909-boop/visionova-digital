import { useI18n } from '../../i18n'

// Accessible radio group rendered as selectable chips or tiles.
export default function ChoiceChips({ name, legend, options, value, onChange, error, variant = 'chips' }) {
  const { t } = useI18n()
  return (
    <fieldset className={`choice choice--${variant}`} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${name}-e` : undefined}>
      <legend>{legend}</legend>
      <div className="choice__grid">
        {options.map((o) => {
          const Icon = o.icon
          return (
            <label key={o.value} className={`choice__opt ${value === o.value ? 'is-on' : ''}`}>
              <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
              {Icon && <Icon size={18} aria-hidden="true" />}
              <span>{o.label}</span>
            </label>
          )
        })}
      </div>
      {error && <span className="field__error" id={`${name}-e`} role="alert">{t(`forms.errors.${error}`)}</span>}
    </fieldset>
  )
}
