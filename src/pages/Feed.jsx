import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import ThreatCard from "../components/ThreatCard"
import { useThreat } from "../context/ThreatContext"
import "../styles/dashboard.css"

const SEVERITIES = [
  { key: "all",      label: "All",      color: "" },
  { key: "critical", label: "Critical", color: "red" },
  { key: "high",     label: "High",     color: "orange" },
  { key: "medium",   label: "Medium",   color: "yellow" },
  { key: "low",      label: "Low",      color: "green" },
]

export default function Feed() {
  const { filtered, filter, setFilter, threatList } = useThreat()

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar title="Live Feed" />
        <div className="page-body">

          <div className="home-hero">
            <div className="home-greeting">
              Live Threat <span>Feed</span>
            </div>
            <div className="home-subtext mono">
              // {threatList.length} THREATS DETECTED · REAL-TIME MONITORING ACTIVE
            </div>
          </div>

          {/* Filters */}
          <div className="feed-controls">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", letterSpacing: 1 }}>
              FILTER:
            </span>
            {SEVERITIES.map(s => (
              <button
                key={s.key}
                className={`filter-btn${filter === s.key ? ` active ${s.color}` : ""}`}
                onClick={() => setFilter(s.key)}
              >
                {s.label}
                {s.key !== "all" && (
                  <span style={{ marginLeft: 6, opacity: 0.6, fontSize: 11 }}>
                    ({threatList.filter(t => t.severity.toLowerCase() === s.key).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Feed list */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                Showing {filtered.length} threat{filtered.length !== 1 ? "s" : ""}
              </div>
              <span className="panel-badge live">● LIVE</span>
            </div>
            <div className="panel-body">
              <div className="feed-list">
                {filtered.length === 0 ? (
                  <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)", fontSize: 13, textAlign: "center", padding: "40px 0" }}>
                    // NO THREATS MATCH CURRENT FILTER
                  </div>
                ) : (
                  filtered.map(t => <ThreatCard key={t.id} threat={t} />)
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
