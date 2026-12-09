import { Languages } from 'lucide-react'
import { LANGUAGES, useI18n } from '../../i18n'

export default function LanguageSwitcher() {
  const { lang, toggleLanguage, t } = useI18n()
  const next = lang === 'en' ? LANGUAGES.ar : LANGUAGES.en
  return (
    <button type="button" className="lang-switch" onClick={toggleLanguage} aria-label={`${t('language.switch')}: ${next.label}`} lang={next.code}>
      <Languages size={17} aria-hidden="true" />
      <span>{next.label}</span>
    </button>
  )
}
