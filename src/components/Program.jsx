const schedule = [
  {
    time: '10:00',
    title: 'Welcome & Opening Remarks',
    text: 'Coffee, greetings and a short introduction to the day.',
  },
  {
    time: '11:00',
    title: 'Keynote: Music and Team Culture',
    text: 'How shared musical experiences build trust at work.',
  },
  {
    time: '13:00',
    title: 'Lunch & Networking',
    text: 'Meet colleagues from other teams over a relaxed lunch.',
  },
  {
    time: '14:30',
    title: 'Workshop: Make Music Together',
    text: 'A hands-on session where everyone plays, no experience needed.',
  },
  {
    time: '18:00',
    title: 'Evening Concert',
    text: 'A live performance by our guest artists to close the day.',
  },
]

function Program() {
  return (
    <section className="section section-gray" id="program">
      <div className="container">
        <h2>Program</h2>
        <div className="timeline">
          {schedule.map((item) => (
            <div className="timeline-item" key={item.time}>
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
