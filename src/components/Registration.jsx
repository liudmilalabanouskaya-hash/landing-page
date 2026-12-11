import { useState } from 'react'

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your full name.'
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!form.company.trim()) newErrors.company = 'Please enter your company.'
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

  return (
    <section className="section section-white" id="registration">
      <div className="container narrow">
        <h2>Registration</h2>
        {submitted ? (
          <div className="success-message">
            <h3>You're registered!</h3>
            <p>Thank you, {form.name}. We look forward to seeing you on October 15.</p>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            <label>
              Full Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'invalid' : ''}
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'invalid' : ''}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </label>
            <label>
              Company
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                className={errors.company ? 'invalid' : ''}
              />
              {errors.company && <span className="error">{errors.company}</span>}
            </label>
            <button type="submit" className="btn btn-primary">
              Register
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Registration
