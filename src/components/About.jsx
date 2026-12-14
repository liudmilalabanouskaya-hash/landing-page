import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './Reveal'

function About() {
  const { t } = useLanguage()

  return (
    <section className="section section-white" id="about">
      <div className="container narrow">
        <Reveal as="h2">{t.about.title}</Reveal>
        <Reveal as="p" delay={0.1}>{t.about.p1}</Reveal>
        <Reveal as="p" delay={0.2}>{t.about.p2}</Reveal>
      </div>
    </section>
  )
}

export default About
