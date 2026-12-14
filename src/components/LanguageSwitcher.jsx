import { useLanguage } from '../i18n/LanguageContext'
import { LANGUAGES } from '../i18n/translations'

const NAMES = { pl: 'Polski', en: 'English', ru: 'Русский' }

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="lang-switcher" role="group" aria-label="Language">
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-btn ${code === lang ? 'active' : ''}`}
          onClick={() => setLang(code)}
          aria-pressed={code === lang}
          title={NAMES[code]}
          lang={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
