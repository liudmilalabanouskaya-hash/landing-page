import logo from '../assets/delay-abama-logo.png'
import Countdown from './Countdown'

function Hero() {
  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <a
        className="hero-logo"
        href="https://www.instagram.com/dj.delay_abama"
        target="_blank"
        rel="noreferrer"
        aria-label="Delay Abama na Instagramie"
      >
        <img src={logo} alt="Delay Abama" />
      </a>
      <div className="container hero-content">
        <p className="hero-tag">Noworoczne warsztaty</p>
        <h1>
          Warsztat malowania <span className="hero-plus">+ DJ set</span>
        </h1>
        <p className="hero-subtitle">Przytulna i luźna atmosfera.</p>
        <Countdown />
        <ul className="hero-details">
          <li>
            <strong>Data</strong> 19.12, sobota, start o 14:00
          </li>
          <li>
            <strong>Miejsce</strong> Brzeska 18, Warszawa
          </li>
          <li>
            <strong>Instagram</strong>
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
          Zapisz się
        </button>
      </div>
    </section>
  )
}

export default Hero
