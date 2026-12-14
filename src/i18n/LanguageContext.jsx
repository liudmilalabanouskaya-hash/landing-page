import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGUAGES, translations } from './translations'

const STORAGE_KEY = 'language'
const DEFAULT_LANGUAGE = 'pl'

const LanguageContext = createContext(null)

// Polish is the default; a saved choice from an earlier visit wins.
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(saved)) return saved
  } catch {
    // Storage can be blocked by the browser - just use the default.
  }
  return DEFAULT_LANGUAGE
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage)

  const setLang = (next) => {
    if (!LANGUAGES.includes(next)) return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore - the choice just won't be remembered.
    }
  }

  const t = translations[lang]

  // Keep the browser tab title and the page language in sync.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.pageTitle
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}

// Picks the right word form for a number, e.g. 1 день / 2 дня / 5 дней.
export function pluralize(lang, n, forms) {
  const category = new Intl.PluralRules(lang).select(n)
  return forms[category] ?? forms.other
}
