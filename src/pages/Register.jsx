import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const initialFormData = {
  name: '',
  email: '',
  password: '',
  role: 'user',
}

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [formData, setFormData] = useState(initialFormData)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    const result = register(formData)
    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate('/dashboard/stats', { replace: true })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <main className="container routePage authPage">
      <section className="panel authPanel">
        <h1 className="pageTitle">Register</h1>
        <p className="muted">Create an account and choose your role.</p>

        <form className="form" onSubmit={handleSubmit}>
          {error ? <p className="formError">{error}</p> : null}
          <label className="field">
            <span className="label">Name</span>
            <input
              className="input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>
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
              minLength={6}
              required
            />
          </label>
          <label className="field">
            <span className="label">Role</span>
            <select className="select" name="role" value={formData.role} onChange={handleChange}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button className="btn btn--primary" type="submit">
            Register
          </button>
        </form>

        <p className="muted authSwitchText">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  )
}
