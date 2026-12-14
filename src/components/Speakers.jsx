import flexiLogo from '../assets/hosts/flexi-pl-logo.png'
import delayAbamaLogo from '../assets/hosts/dj-delay-abama-logo.png'
import { useLanguage } from '../i18n/LanguageContext'

function Speakers() {
  const { t } = useLanguage()

  const hosts = [
    {
      logo: flexiLogo,
      name: 'flexi_pl',
      role: t.speakers.paintingRole,
      handle: 'flexi_pl',
    },
    {
      logo: delayAbamaLogo,
      name: 'dj.delay_abama',
      role: t.speakers.djRole,
      handle: 'dj.delay_abama',
    },
  ]

  return (
    <section className="section section-white" id="speakers">
      <div className="container">
        <h2>{t.speakers.title}</h2>
        <div className="speakers-grid speakers-grid-two">
          {hosts.map((host) => (
            <div className="speaker-card" key={host.handle}>
              <img
                className="avatar avatar-logo"
                src={host.logo}
                alt={`${t.speakers.logoAlt} ${host.name}`}
              />
              <h3>{host.name}</h3>
              <p className="speaker-role">{host.role}</p>
              <p>
                <a
                  href={`https://www.instagram.com/${host.handle}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.speakers.instagram} @{host.handle}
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
