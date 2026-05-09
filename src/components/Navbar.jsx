import { useState, useEffect } from "react"
import { MdSearch, MdNotifications, MdRefresh, MdFullscreen } from "react-icons/md"

export default function Navbar({ title = "Dashboard" }) {
  const [time, setTime] = useState(new Date())
  const [notifs] = useState(7)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const pad = n => String(n).padStart(2, "0")
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`
  const dateStr = time.toDateString().toUpperCase()

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-breadcrumb">
          <span>CYBERSHIELD</span> / {title.toUpperCase()}
        </div>

        <div className="navbar-search">
          <MdSearch className="navbar-search-icon" />
          <input placeholder="Search threats, IPs, CVEs..." />
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-time">
          <span className="mono">{timeStr}</span>
          &nbsp;&nbsp;
          <span style={{ color: "var(--text-dim)", fontSize: 11 }}>{dateStr}</span>
        </div>

        <button className="navbar-icon-btn" title="Refresh">
          <MdRefresh />
        </button>

        <button className="navbar-icon-btn" title="Notifications">
          <MdNotifications />
          {notifs > 0 && (
            <span className="navbar-notif-badge">{notifs}</span>
          )}
        </button>

        <button className="navbar-icon-btn" title="Fullscreen"
          onClick={() => document.documentElement.requestFullscreen?.()}>
          <MdFullscreen />
        </button>
      </div>
    </header>
  )
}
