import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './locales/en'
import ar from './locales/ar'

const dictionaries = { en, ar }
export const LANGUAGES = {
  en: { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  ar: { code: 'ar', label: 'العربية', short: 'عربي', dir: 'rtl' },
}
export const DEFAULT_LANGUAGE = 'en'
const STORAGE_KEY = 'visionova:lang'

const lookup = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj)

function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && LANGUAGES[stored] ? stored : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(readStoredLanguage)
  const { dir } = LANGUAGES[lang]

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* storage unavailable */ }
  }, [lang, dir])

  const t = useCallback((key, vars) => {
    const value = lookup(dictionaries[lang], key) ?? lookup(dictionaries[DEFAULT_LANGUAGE], key) ?? key
    if (typeof value !== 'string' || !vars) return value
    return value.replace(/\{\{(\w+)\}\}/g, (_, name) => (vars[name] ?? ''))
  }, [lang])

  const toggleLanguage = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), [])

  const value = useMemo(
    () => ({ lang, dir, isRTL: dir === 'rtl', setLang, toggleLanguage, t }),
    [lang, dir, toggleLanguage, t],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
