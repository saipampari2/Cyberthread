import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { MdEmail, MdLock, MdShield } from "react-icons/md"
import { useAuth } from "../context/AuthContext"
import "../styles/login.css"

export default function Login() {
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
  const [loading, setLoading]   = useState(false)
  const { login } = useAuth()
  const navigate   = useNavigate()

  const handleLogin = () => {
    setError("")
    if (!email || !password) {
      setError("⚠ All fields are required.")
      return
    }
    if (!email.includes("@")) {
      setError("⚠ Enter a valid email address.")
      return
    }
    if (password.length < 6) {
      setError("⚠ Password must be at least 6 characters.")
      return
    }

    setLoading(true)
    setTimeout(() => {
      login(email)
      navigate("/")
    }, 800)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin()
  }

  return (
    <div className="auth-page">
      <div className="auth-bg-grid" />
      <div className="auth-bg-glow" />

      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon"><MdShield /></div>
          <div className="auth-logo-text">CYBER<span>SHIELD</span></div>
        </div>

        <div className="auth-tagline mono">// THREAT INTELLIGENCE PLATFORM v2.4</div>

        <h2 className="auth-title">Operator Login</h2>
        <p className="auth-subtitle">Authorized personnel only. All access is monitored.</p>

        {error && <div className="auth-error">{error}</div>}

        {/* Email */}
        <div className="auth-field">
          <label>Email / Operator ID</label>
          <div className="auth-input-wrap">
            <MdEmail className="auth-input-icon" />
            <input
              type="email"
              placeholder="operator@cybershield.io"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        {/* Password */}
        <div className="auth-field">
          <label>Access Key / Password</label>
          <div className="auth-input-wrap">
            <MdLock className="auth-input-icon" />
            <input
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        {/* Options */}
        <div className="auth-options">
          <label className="auth-remember">
            <input type="checkbox" style={{ width: "auto", padding: 0, display: "inline" }} />
            Remember device
          </label>
          <a href="#" className="auth-forgot">Forgot access key?</a>
        </div>

        {/* Submit */}
        <button className="auth-btn" onClick={handleLogin} disabled={loading}>
          {loading ? "AUTHENTICATING..." : "AUTHENTICATE"}
        </button>

        <div className="auth-divider">OR</div>

        <div className="auth-footer">
          No account? <Link to="/register">Request access</Link>
        </div>

        {/* Status bar */}
        <div className="auth-status-bar">
          <div className="status-dot" />
          <div className="status-text">SECURE CONNECTION ESTABLISHED · AES-256 ENCRYPTED</div>
        </div>
      </div>
    </div>
  )
}
