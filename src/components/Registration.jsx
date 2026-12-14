import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { REGISTRATION_URL } from '../config'
import Reveal from './Reveal'

function Registration() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', phone: '', consent: false, website: '' })
  // Errors are stored as codes (e.g. 'nameRequired'), not text,
  // so they change language together with the rest of the page.
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('') // problem with sending (not with one field)
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [full, setFull] = useState(false) // all seats taken

  // When the page opens, ask the sheet whether there are still free seats
  useEffect(() => {
    if (!REGISTRATION_URL) return
    fetch(REGISTRATION_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.full) setFull(true)
      })
      .catch(() => {
        // If the check fails, just show the form; the sheet checks again on sending
      })
  }, [])

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'nameRequired'
    // E-mail is optional, but if something is typed it must look like an e-mail
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      newErrors.email = 'emailInvalid'
    }
    // Phone is required: digits with optional +, spaces, dashes, brackets (9-15 digits)
    const phone = form.phone.trim()
    const digits = phone.replace(/\D/g, '')
    if (!phone) {
      newErrors.phone = 'phoneRequired'
    } else if (!/^[+\d\s\-()]+$/.test(phone) || digits.length < 9 || digits.length > 15) {
      newErrors.phone = 'phoneInvalid'
    }
    if (!form.consent) newErrors.consent = 'consentRequired'
    return newErrors
  }

  // Sends the registration to the Google Sheet. Returns the answer: 'ok', 'full', 'duplicate' ...
  const send = async () => {
    if (!REGISTRATION_URL) return 'error'
    const body = new URLSearchParams({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      consent: form.consent ? 'yes' : 'no',
      website: form.website, // hidden bot trap, normally empty
    })
    try {
      const res = await fetch(REGISTRATION_URL, { method: 'POST', body })
      const data = await res.json()
      return data.status || 'error'
    } catch {
      return 'error'
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    const newErrors = validate()
    setErrors(newErrors)
    setFormError('')
    if (Object.keys(newErrors).length > 0) return

    setSending(true)
    const status = await send()
    setSending(false)

    if (status === 'ok') setSubmitted(true)
    else if (status === 'full') setFull(true)
    else if (status === 'duplicate') setFormError('duplicate')
    else setFormError('sendFailed')
  }

  const r = t.registration

  return (
    <section className="section section-blue" id="registration">
      <div className="container narrow">
        <Reveal as="h2">{r.title}</Reveal>
        {submitted ? (
          <Reveal className="success-message">
            <h3>{r.successTitle}</h3>
            <p>{r.success(form.name)}</p>
          </Reveal>
        ) : full ? (
          <Reveal className="success-message">
            <h3>{r.fullTitle}</h3>
            <p>{r.fullText}</p>
          </Reveal>
        ) : (
          <Reveal as="form" className="form" delay={0.1} onSubmit={handleSubmit} noValidate>
            <label>
              {r.name}
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'invalid' : ''}
              />
              {errors.name && <span className="error">{r.errors[errors.name]}</span>}
            </label>
            <label>
              {r.email}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'invalid' : ''}
              />
              {errors.email && <span className="error">{r.errors[errors.email]}</span>}
            </label>
            <label>
              {r.phone}
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={errors.phone ? 'invalid' : ''}
              />
              {errors.phone && <span className="error">{r.errors[errors.phone]}</span>}
            </label>

            {/* Hidden trap for bots: people never see or fill this field */}
            <div className="form-trap" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <label className="consent">
              <span className="consent-row">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                />
                <span>{r.consent}</span>
              </span>
              {errors.consent && <span className="error">{r.errors[errors.consent]}</span>}
            </label>

            {formError && (
              <p className="form-error" role="alert">
                {r.errors[formError]}
              </p>
            )}

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? r.sending : r.submit}
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Registration
