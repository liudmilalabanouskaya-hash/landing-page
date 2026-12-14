import logo from '../assets/delay-abama-logo.png'
import Countdown from './Countdown'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../i18n/LanguageContext'

function Hero() {
  const { t } = useLanguage()

  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <Countdown />
      <LanguageSwitcher />
      <a
        className="hero-logo"
        href="https://www.instagram.com/dj.delay_abama"
        target="_blank"
        rel="noreferrer"
        aria-label={t.hero.logoLabel}
      >
        <img src={logo} alt="Delay Abama" />
      </a>
      <div className="container hero-content">
        <p className="hero-tag">{t.hero.tag}</p>
        <h1>
          {t.hero.title} <span className="hero-plus">{t.hero.titlePlus}</span>
        </h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <ul className="hero-details">
          <li>
            <strong>{t.hero.dateLabel}</strong> {t.hero.date}
          </li>
          <li>
            <strong>{t.hero.placeLabel}</strong> {t.hero.place}
          </li>
          <li>
            <strong>{t.hero.instagramLabel}</strong>
            <a href="https://www.instagram.com/flexi_pl" target="_blank" rel="noreferrer">
              @flexi_pl
            </a>
            {' · '}
            <a href="https://www.instagram.com/dj.delay_abama" target="_blank" rel="noreferrer">
              @dj.delay_abama
            </a>
          </li>
        </ul>
        <button className="btn btn-light" onClick={scrollToRegistration}>
          {t.hero.button}
        </button>
      </div>
    </section>
  )
}

export default Hero
