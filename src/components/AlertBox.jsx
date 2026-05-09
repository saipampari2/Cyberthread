import { MdWarning, MdError, MdInfo } from "react-icons/md"

const ALERTS = [
  { type: "critical", title: "CRITICAL ALERT",  msg: "Active ransomware infection detected on WIN-SRV-03. Immediate containment required.", time: "Just now" },
  { type: "high",     title: "HIGH PRIORITY",   msg: "DDoS attack in progress. Traffic spike of 40Gbps detected from 12 origin countries.", time: "3 min ago" },
  { type: "info",     title: "THREAT INTEL",    msg: "New IOC list published for LockBit 3.0. 47 new hashes added to blocklist.", time: "12 min ago" },
]

const iconMap = {
  critical: <MdError />,
  high: <MdWarning />,
  info: <MdInfo />,
}

export default function AlertBox({ alerts = ALERTS }) {
  return (
    <div>
      {alerts.map((alert, i) => (
        <div key={i} className={`alert-box ${alert.type}`}>
          <span className="alert-icon">{iconMap[alert.type]}</span>
          <div className="alert-content">
            <div className="alert-title">{alert.title}</div>
            <div className="alert-msg">{alert.msg}</div>
            <div className="alert-time">{alert.time}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
