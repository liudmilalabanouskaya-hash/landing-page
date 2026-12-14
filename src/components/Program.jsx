import { useLanguage } from '../i18n/LanguageContext'

function Program() {
  const { t } = useLanguage()

  return (
    <section className="section section-dark" id="program">
      <div className="container">
        <h2>{t.program.title}</h2>
        <div className="timeline">
          {t.program.items.map((item) => (
            <div className="timeline-item" key={item.title}>
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
