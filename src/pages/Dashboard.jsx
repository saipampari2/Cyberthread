import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import ThreatCard from "../components/ThreatCard"
import AlertBox from "../components/AlertBox"
import { ThreatAreaChart, ThreatPieChart } from "../components/Charts"
import { useThreat } from "../context/ThreatContext"
import { useAuth } from "../context/AuthContext"
import {
  MdBugReport, MdWarning, MdShield, MdSpeed,
  MdTrendingUp, MdFeed, MdPieChart
} from "react-icons/md"
import "../styles/dashboard.css"

export default function Dashboard() {
  const { threatList, criticalCount, highCount } = useThreat()
  const { user } = useAuth()

  const recentThreats = threatList.slice(0, 5)

  const stats = [
    { label: "Total Threats",   value: threatList.length, delta: "+12% today",  dir: "up",   color: "cyan",   icon: <MdBugReport /> },
    { label: "Critical",        value: criticalCount,     delta: "+3 new",       dir: "up",   color: "red",    icon: <MdWarning /> },
    { label: "Blocked",         value: 284,               delta: "-8% today",    dir: "down", color: "green",  icon: <MdShield /> },
    { label: "Avg. Response",   value: "4.2m",            delta: "Target: 5m",   dir: "down", color: "orange", icon: <MdSpeed /> },
  ]

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar title="Dashboard" />
        <div className="page-body">

          {/* Greeting */}
          <div className="home-hero">
            <div className="home-greeting">
              Welcome back, <span>{user?.name || "Operator"}</span>
            </div>
            <div className="home-subtext mono">
              // SYSTEM ONLINE · MONITORING {threatList.length} THREATS · {new Date().toUTCString().toUpperCase()}
            </div>

            {/* Threat level banner */}
            <div className="threat-level-banner">
              <span className="tl-label">THREAT LEVEL</span>
              <span className="tl-level">HIGH</span>
              <div className="tl-bar"><div className="tl-bar-fill" /></div>
              <span className="tl-pct">78%</span>
            </div>
          </div>

          {/* Stat cards */}
          <div className="stats-row">
            {stats.map((s, i) => (
              <div key={i} className={`stat-card ${s.color}`} style={{ animationDelay: `${i * 80}ms` }}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div className={`stat-delta ${s.dir}`}>
                  <MdTrendingUp style={{ verticalAlign: "middle" }} /> {s.delta}
                </div>
              </div>
            ))}
          </div>

          {/* Main content grid */}
          <div className="content-grid">
            {/* Recent threats */}
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">
                  <MdFeed className="panel-title-icon" /> Recent Threats
                </div>
                <span className="panel-badge live">● LIVE</span>
              </div>
              <div className="panel-body">
                <div className="threat-list">
                  {recentThreats.map(t => <ThreatCard key={t.id} threat={t} />)}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Active alerts */}
              <div className="panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <MdWarning className="panel-title-icon" /> Active Alerts
                  </div>
                  <span className="panel-badge count">3</span>
                </div>
                <div className="panel-body">
                  <AlertBox />
                </div>
              </div>

              {/* Pie chart */}
              <div className="panel">
                <div className="panel-header">
                  <div className="panel-title">
                    <MdPieChart className="panel-title-icon" /> Threat Mix
                  </div>
                </div>
                <div className="panel-body">
                  <ThreatPieChart />
                </div>
              </div>
            </div>
          </div>

          {/* Area chart */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <MdTrendingUp className="panel-title-icon" /> Weekly Threat Trend
              </div>
              <span className="panel-badge live">● LIVE</span>
            </div>
            <div className="panel-body">
              <ThreatAreaChart />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
