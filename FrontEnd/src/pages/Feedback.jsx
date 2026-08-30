import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sentiment from 'sentiment'
import { submitFeedback } from '../api.js'
import { useAuth } from '../AuthContext.jsx'
import Brand from '../components/Brand.jsx'
import AuroraBg from '../components/AuroraBg.jsx'
import SentimentGauge from '../components/SentimentGauge.jsx'

const analyzer = new Sentiment()

export default function Feedback() {
  const [feedback, setFeedback] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { token, username, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const analysis = analyzer.analyze(feedback)
    setResult(analysis)

    setLoading(true)
    try {
      await submitFeedback(token, feedback)
      setSuccess('Feedback submitted successfully.')
      setFeedback('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const initial = username ? username[0].toUpperCase() : '?'

  return (
    <div className="page">
      <AuroraBg />
      <div className="card wide">
        <div className="topbar">
          <Brand />
          <button className="link" onClick={handleLogout}>
            Log out
          </button>
        </div>
        <div className="who" style={{ marginBottom: '1.5rem' }}>
          <div className="avatar">{initial}</div>
          <span>
            Signed in as <strong>{username}</strong>
          </span>
        </div>

        {error && <div className="error">⚠ {error}</div>}
        {success && <div className="success">✓ {success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="feedback">Your feedback</label>
            <textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
              placeholder="Tell us what you think..."
            />
          </div>
          <button className="primary" type="submit" disabled={loading || !feedback.trim()}>
            {loading ? 'Submitting...' : 'Analyze & submit'}
          </button>
        </form>

        {result && (
          <div className="gauge-card">
            <SentimentGauge score={result.score} comparative={result.comparative} />

            {(result.positive.length > 0 || result.negative.length > 0) && (
              <div className="chip-groups">
                {result.positive.length > 0 && (
                  <div className="chip-row">
                    <span className="chip-label">Positive</span>
                    {result.positive.map((word, i) => (
                      <span className="chip positive" key={`${word}-${i}`}>
                        {word}
                      </span>
                    ))}
                  </div>
                )}
                {result.negative.length > 0 && (
                  <div className="chip-row">
                    <span className="chip-label">Negative</span>
                    {result.negative.map((word, i) => (
                      <span className="chip negative" key={`${word}-${i}`}>
                        {word}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
