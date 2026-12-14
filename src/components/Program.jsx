const schedule = [
  {
    time: '14:00',
    title: 'Start warsztatu malowania',
    text: 'Zaczynamy w sobotę 19.12 przy Brzeskiej 18.',
  },
  {
    time: 'W trakcie',
    title: 'DJ set',
    text: 'Muzyka od dj.delay_abama podczas warsztatu.',
  },
  {
    time: '16:30–17:00',
    title: 'Zakończenie',
    text: 'Całość trwa 2,5–3 godziny.',
  },
]

function Program() {
  return (
    <section className="section section-dark" id="program">
      <div className="container">
        <h2>Program</h2>
        <div className="timeline">
          {schedule.map((item) => (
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
