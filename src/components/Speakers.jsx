import flexiLogo from '../assets/hosts/flexi-pl-logo.png'
import delayAbamaLogo from '../assets/hosts/dj-delay-abama-logo.png'

const hosts = [
  {
    logo: flexiLogo,
    name: 'flexi_pl',
    role: 'Warsztat malowania',
    handle: 'flexi_pl',
  },
  {
    logo: delayAbamaLogo,
    name: 'dj.delay_abama',
    role: 'DJ set',
    handle: 'dj.delay_abama',
  },
]

function Speakers() {
  return (
    <section className="section section-white" id="speakers">
      <div className="container">
        <h2>Prowadzący</h2>
        <div className="speakers-grid speakers-grid-two">
          {hosts.map((host) => (
            <div className="speaker-card" key={host.handle}>
              <img
                className="avatar avatar-logo"
                src={host.logo}
                alt={`Logo ${host.name}`}
              />
              <h3>{host.name}</h3>
              <p className="speaker-role">{host.role}</p>
              <p>
                <a
                  href={`https://www.instagram.com/${host.handle}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram @{host.handle}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
