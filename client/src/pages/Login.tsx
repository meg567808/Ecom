import React, { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useUi } from "../context/UiContext"
import "../styles/Auth.css"

const Login: React.FC = () => {
  const { login } = useAuth()
  const { showToast } = useUi()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as any)?.from || "/"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await login({ email, password })
      showToast("success", "Logged in successfully")
      navigate(from, { replace: true })
    } catch (err: any) {
      setError(err?.message || "Login failed")
      showToast("error", err?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page auth-page">
      <div className="auth-grid">
        <section className="auth-hero">
          <div className="auth-hero-header">
            <h1 className="auth-hero-title">Welcome back</h1>
            <p className="auth-hero-subtitle">
              Sign in to continue shopping, manage your profile, and place
              orders using your existing backend APIs.
            </p>
          </div>
          <div className="auth-badges">
            <span className="auth-badge">JWT secured</span>
            <span className="auth-badge">MongoDB powered</span>
            <span className="auth-badge">MERN stack</span>
          </div>
          <div className="auth-or-divider">
            <span className="auth-or-divider-line" />
            <span>Frontend is fully wired to /login & /users APIs</span>
            <span className="auth-or-divider-line" />
          </div>
        </section>

        <section className="card-panel">
          <div className="card-panel-header">
            <div>
              <h2 className="card-panel-title">Sign in</h2>
              <p className="card-panel-subtitle">
                Use the email and password you created from the backend routes.
              </p>
            </div>
          </div>

          {error && (
            <div className="alert alert-error mt-2">
              <span className="alert-dot" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3">
            <label className="field">
              <span>Email</span>
              <input
                className="field-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                className="field-input"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </label>

            <button
              type="submit"
              className="primary-button mt-2"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div className="auth-form-footer">
            New here? <Link to="/register">Create an account</Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Login

