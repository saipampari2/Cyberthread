const threats = [
  {
    id: 1,
    text: "Phishing campaign targeting bank credentials via spoofed login pages",
    category: "Phishing",
    severity: "High",
    source: "OSINT",
    ip: "192.168.1.45",
    time: "2 min ago"
  },
  {
    id: 2,
    text: "LockBit 3.0 ransomware spreading via malicious email attachments",
    category: "Ransomware",
    severity: "Critical",
    source: "Dark Web",
    ip: "10.0.0.23",
    time: "8 min ago"
  },
  {
    id: 3,
    text: "Possible data exfiltration detected — 2.4GB outbound to unknown host",
    category: "Data Leak",
    severity: "Critical",
    source: "IDS Alert",
    ip: "203.45.67.89",
    time: "15 min ago"
  },
  {
    id: 4,
    text: "SQL injection attempt detected on public-facing API endpoint",
    category: "SQL Injection",
    severity: "High",
    source: "WAF",
    ip: "45.33.100.12",
    time: "23 min ago"
  },
  {
    id: 5,
    text: "Brute-force login attempts — 3,400 requests in 5 minutes",
    category: "Brute Force",
    severity: "Medium",
    source: "Auth Log",
    ip: "87.101.55.20",
    time: "31 min ago"
  },
  {
    id: 6,
    text: "Zero-day exploit targeting Apache HTTP Server < 2.4.52",
    category: "Zero-Day",
    severity: "Critical",
    source: "CVE Feed",
    ip: "—",
    time: "45 min ago"
  },
  {
    id: 7,
    text: "Suspicious PowerShell execution detected on endpoint WIN-44A",
    category: "Malware",
    severity: "High",
    source: "EDR",
    ip: "192.168.5.101",
    time: "1h ago"
  },
  {
    id: 8,
    text: "DDoS flood incoming — 40Gbps UDP traffic from 12 countries",
    category: "DDoS",
    severity: "Critical",
    source: "NetFlow",
    ip: "Multiple",
    time: "1h 20min ago"
  },
  {
    id: 9,
    text: "Outdated SSL certificate on payment gateway — TLS 1.0 in use",
    category: "Misconfiguration",
    severity: "Medium",
    source: "Scanner",
    ip: "—",
    time: "2h ago"
  },
  {
    id: 10,
    text: "Tor exit node connection attempt detected from internal subnet",
    category: "Suspicious Traffic",
    severity: "Low",
    source: "Firewall",
    ip: "192.168.2.77",
    time: "3h ago"
  }
]

export default threats

export const chartData = [
  { name: "Mon", phishing: 12, malware: 7, ddos: 3, intrusion: 5 },
  { name: "Tue", phishing: 18, malware: 11, ddos: 6, intrusion: 9 },
  { name: "Wed", phishing: 9,  malware: 14, ddos: 2, intrusion: 7 },
  { name: "Thu", phishing: 24, malware: 8,  ddos: 8, intrusion: 12 },
  { name: "Fri", phishing: 31, malware: 17, ddos: 5, intrusion: 15 },
  { name: "Sat", phishing: 16, malware: 6,  ddos: 4, intrusion: 6 },
  { name: "Sun", phishing: 22, malware: 13, ddos: 9, intrusion: 10 }
]

export const pieData = [
  { name: "Phishing",    value: 31, color: "#00d4ff" },
  { name: "Ransomware",  value: 18, color: "#ff3b5c" },
  { name: "DDoS",        value: 14, color: "#ff8c00" },
  { name: "Malware",     value: 22, color: "#ffd600" },
  { name: "Other",       value: 15, color: "#6b9ab8"  }
]
