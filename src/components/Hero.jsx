function Hero() {
  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container hero-content">
        <p className="hero-tag">Corporate Music Event</p>
        <h1>Harmony Summit 2026</h1>
        <p className="hero-subtitle">
          One evening where music brings teams together.
        </p>
        <ul className="hero-details">
          <li>
            <strong>Date:</strong> October 15, 2026
          </li>
          <li>
            <strong>Location:</strong> Grand Concert Hall, Warsaw
          </li>
        </ul>
        <button className="btn btn-light" onClick={scrollToRegistration}>
          Register Now
        </button>
      </div>
    </section>
  )
}

export default Hero
