import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  // Егер бұрын кірген болса — тікелей бетке
  const from = location.state?.from || '/'

  // Кірген пайдаланушыны login бетіне кіргізбейміз
  if (isAuthenticated) {
    navigate(from, { replace: true })
    return null
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const result = login(formData)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(from, { replace: true })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <main className="container routePage authPage">
      <section className="panel authPanel">
        <h1 className="pageTitle">Login</h1>
        <p className="muted">Sign in as admin or user.</p>

        <form className="form" onSubmit={handleSubmit}>
          {error ? <p className="formError">{error}</p> : null}
          <label className="field">
            <span className="label">Email</span>
            <input
              className="input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="field">
            <span className="label">Password</span>
            <input
              className="input"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>
          <button className="btn btn--primary" type="submit">
            Login
          </button>
        </form>

        <p className="muted authSwitchText">
          No account yet? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  )
}
