export default function ThreatCard({ threat }) {
  const sev = threat.severity.toLowerCase()

  return (
    <div className={`threat-card severity-${sev}`}>
      <div className="threat-severity-bar" />
      <div className="threat-info">
        <div className="threat-header">
          <span className="threat-category">{threat.category}</span>
          <span className="threat-time">{threat.time}</span>
        </div>
        <p className="threat-text">{threat.text}</p>
        <div className="threat-meta">
          <span className="threat-tag">{threat.source}</span>
          {threat.ip !== "—" && threat.ip !== "Multiple" && (
            <span className="threat-tag mono">{threat.ip}</span>
          )}
          <span className="threat-severity-badge">{threat.severity.toUpperCase()}</span>
        </div>
      </div>
    </div>
  )
}
