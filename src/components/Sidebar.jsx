import { useNavigate, useLocation } from "react-router-dom"
import {
  MdDashboard, MdFeed, MdBarChart, MdSettings,
  MdShield, MdLogout, MdBugReport, MdWifiTethering, MdPerson
} from "react-icons/md"
import { useAuth } from "../context/AuthContext"

const navItems = [
  { label: "Dashboard",  icon: <MdDashboard />,    path: "/",        badge: null },
  { label: "Live Feed",  icon: <MdFeed />,          path: "/feed",    badge: 4 },
  { label: "Analytics",  icon: <MdBarChart />,      path: "/analytics",badge: null },
  { label: "Threats",    icon: <MdBugReport />,     path: "/threats", badge: null },
  { label: "Network",    icon: <MdWifiTethering />, path: "/network", badge: null },
]

const bottomItems = [
  { label: "Profile",    icon: <MdPerson />,     path: "/profile" },
  { label: "Settings",   icon: <MdSettings />,   path: "/settings" },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : "OP"

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon"><MdShield /></div>
        <div className="sidebar-logo-name">
          CYBER<span>SHIELD</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main</div>
        {navItems.map(item => (
          <button
            key={item.path}
            className={`nav-item${location.pathname === item.path ? " active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            {item.label}
            {item.badge && (
              <span className="nav-badge">{item.badge}</span>
            )}
          </button>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>System</div>
        {bottomItems.map(item => (
          <button
            key={item.path}
            className={`nav-item${location.pathname === item.path ? " active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user?.name || "Operator"}</div>
            <div className="sidebar-user-role">● ONLINE</div>
          </div>
          <button className="sidebar-logout" onClick={handleLogout} title="Logout">
            <MdLogout />
          </button>
        </div>
      </div>
    </aside>
  )
}
