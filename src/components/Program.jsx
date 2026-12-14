import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './Reveal'

function Program() {
  const { t } = useLanguage()

  return (
    <section className="section section-dark" id="program">
      <div className="container">
        <Reveal as="h2">{t.program.title}</Reveal>
        <div className="timeline">
          {t.program.items.map((item, index) => (
            <Reveal className="timeline-item" delay={index * 0.12} key={index}>
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
