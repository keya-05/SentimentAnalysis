import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as loginRequest } from '../api.js'
import { useAuth } from '../AuthContext.jsx'
import Brand from '../components/Brand.jsx'
import AuroraBg from '../components/AuroraBg.jsx'
import { UserIcon, LockIcon } from '../components/icons.jsx'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  function fillDemo() {
    setUsername('demo')
    setPassword('demo1234')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await loginRequest(username, password)
      login(data.token, username)
      navigate('/feedback')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <AuroraBg />
      <div className="card">
        <Brand />
        <h1>Welcome back</h1>
        <p className="subtitle">Log in to analyze and submit your feedback.</p>
        {error && <div className="error">⚠ {error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="username">Username</label>
            <div className="input-wrap">
              <UserIcon />
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                placeholder="yourname"
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="input-wrap">
              <LockIcon />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
          </div>
          <button className="primary" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
        <div className="footer-link">
          No account? <Link to="/register">Create one</Link>
        </div>
        <div className="footer-link">
          Just looking? <button type="button" className="link" onClick={fillDemo}>Use demo login</button>
        </div>
      </div>
    </div>
  )
}
