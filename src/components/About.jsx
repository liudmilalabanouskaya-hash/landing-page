import { useLanguage } from '../i18n/LanguageContext'

function About() {
  const { t } = useLanguage()

  return (
    <section className="section section-white" id="about">
      <div className="container narrow">
        <h2>{t.about.title}</h2>
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
      </div>
    </section>
  )
}

export default About
