import { useState } from 'react'

const initialForm = {
  fullName: '',
  email: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const fullName = form.fullName.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!fullName || !email || !message) {
      setError('Please complete all fields.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    setSent(true)
    setForm(initialForm)
    setError('')
  }

  return (
    <main className="container routePage">
      <section className="panel">
        <h1 className="pageTitle">Contact us</h1>
        <p className="muted">Questions, wholesale requests, or support. We reply quickly.</p>

        <form className="form contactForm" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="label" htmlFor="fullName">
              Full name
            </label>
            <input
              id="fullName"
              className="input"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="input"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className="input textarea"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
            />
          </div>

          {error ? <div className="formError">{error}</div> : null}
          {sent ? <div className="formSuccess">Message sent successfully.</div> : null}

          <button className="btn btn--primary" type="submit">
            Send message
          </button>
        </form>
      </section>
    </main>
  )
}

