import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './Reveal'

function Registration() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  // Errors are stored as codes (e.g. 'nameRequired'), not text,
  // so they change language together with the rest of the page.
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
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
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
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
            <button type="submit" className="btn btn-primary">
              {r.submit}
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Registration
