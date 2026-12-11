const speakers = [
  {
    name: 'Anna Kowalska',
    role: 'Conductor, Warsaw Chamber Orchestra',
    bio: 'Anna has led orchestras for 15 years and loves bringing teams into the music.',
  },
  {
    name: 'Michael Reed',
    role: 'Head of People, Nordic Tech',
    bio: 'Michael studies how creative activities improve teamwork and happiness at work.',
  },
  {
    name: 'Sofia Marino',
    role: 'Music Therapist, Harmony Lab',
    bio: 'Sofia designs group music sessions that help people relax and connect.',
  },
  {
    name: 'David Chen',
    role: 'Composer & Producer',
    bio: 'David writes music for film and will lead our hands-on workshop.',
  },
]

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

function Speakers() {
  return (
    <section className="section section-white" id="speakers">
      <div className="container">
        <h2>Speakers</h2>
        <div className="speakers-grid">
          {speakers.map((speaker) => (
            <div className="speaker-card" key={speaker.name}>
              <div className="avatar">{getInitials(speaker.name)}</div>
              <h3>{speaker.name}</h3>
              <p className="speaker-role">{speaker.role}</p>
              <p>{speaker.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
