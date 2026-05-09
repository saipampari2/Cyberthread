import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { MdEmail, MdLock, MdPerson, MdShield, MdBadge } from "react-icons/md"
import "../styles/login.css"

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", role: "Analyst", password: "", confirm: "" })
  const [error, setError]   = useState("")
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleRegister = () => {
    setError("")
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("⚠ All fields are required."); return
    }
    if (form.password !== form.confirm) {
      setError("⚠ Passwords do not match."); return
    }
    if (form.password.length < 6) {
      setError("⚠ Password must be at least 6 characters."); return
    }
    setSuccess(true)
    setTimeout(() => navigate("/login"), 1500)
  }

  return (
    <div className="auth-page">
      <div className="auth-bg-grid" />
      <div className="auth-bg-glow" />

      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon"><MdShield /></div>
          <div className="auth-logo-text">CYBER<span>SHIELD</span></div>
        </div>

        <div className="auth-tagline mono">// REQUEST OPERATOR ACCESS</div>

        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Submit your credentials for access review.</p>

        {error && <div className="auth-error">{error}</div>}

        {success && (
          <div className="auth-error" style={{ background: "rgba(0,255,136,0.08)", borderColor: "rgba(0,255,136,0.4)", color: "var(--accent-green)" }}>
            ✔ Account requested. Redirecting to login...
          </div>
        )}

        <div className="auth-field">
          <label>Full Name</label>
          <div className="auth-input-wrap">
            <MdPerson className="auth-input-icon" />
            <input placeholder="John Operator" value={form.name} onChange={update("name")} />
          </div>
        </div>

        <div className="auth-field">
          <label>Email</label>
          <div className="auth-input-wrap">
            <MdEmail className="auth-input-icon" />
            <input type="email" placeholder="you@cybershield.io" value={form.email} onChange={update("email")} />
          </div>
        </div>

        <div className="auth-field">
          <label>Role</label>
          <div className="auth-input-wrap">
            <MdBadge className="auth-input-icon" />
            <select
              value={form.role}
              onChange={update("role")}
              style={{
                width: "100%", padding: "11px 12px 11px 38px",
                background: "var(--bg-deep)", border: "1px solid var(--border)",
                borderRadius: 3, color: "var(--text-primary)",
                fontFamily: "var(--font-mono)", fontSize: 13
              }}
            >
              <option>Analyst</option>
              <option>SOC Engineer</option>
              <option>Manager</option>
              <option>Admin</option>
            </select>
          </div>
        </div>

        <div className="auth-field">
          <label>Password</label>
          <div className="auth-input-wrap">
            <MdLock className="auth-input-icon" />
            <input type="password" placeholder="••••••••" value={form.password} onChange={update("password")} />
          </div>
        </div>

        <div className="auth-field">
          <label>Confirm Password</label>
          <div className="auth-input-wrap">
            <MdLock className="auth-input-icon" />
            <input type="password" placeholder="••••••••" value={form.confirm} onChange={update("confirm")} />
          </div>
        </div>

        <button className="auth-btn" onClick={handleRegister} style={{ marginTop: 8 }}>
          REQUEST ACCESS
        </button>

        <div className="auth-divider">ALREADY REGISTERED?</div>
        <div className="auth-footer">
          <Link to="/login">Return to login</Link>
        </div>

        <div className="auth-status-bar">
          <div className="status-dot" />
          <div className="status-text">SECURE REGISTRATION · ADMIN APPROVAL REQUIRED</div>
        </div>
      </div>
    </div>
  )
}
