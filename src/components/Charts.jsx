import {
  AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts"
import { chartData, pieData } from "../data/threats"

const TOOLTIP_STYLE = {
  backgroundColor: "#060f1a",
  border: "1px solid #0d3a5c",
  borderRadius: 3,
  fontFamily: "'Share Tech Mono', monospace",
  fontSize: 11,
  color: "#e0f4ff",
}

export function ThreatAreaChart() {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="gPhishing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gMalware" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff3b5c" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ff3b5c" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gDdos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff8c00" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ff8c00" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" tick={{ fill: "#6b9ab8", fontSize: 11, fontFamily: "Share Tech Mono" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6b9ab8", fontSize: 11, fontFamily: "Share Tech Mono" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Share Tech Mono", color: "#6b9ab8" }} />
          <Area type="monotone" dataKey="phishing" stroke="#00d4ff" strokeWidth={2} fill="url(#gPhishing)" />
          <Area type="monotone" dataKey="malware"  stroke="#ff3b5c" strokeWidth={2} fill="url(#gMalware)" />
          <Area type="monotone" dataKey="ddos"     stroke="#ff8c00" strokeWidth={2} fill="url(#gDdos)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ThreatBarChart() {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} barSize={10} barCategoryGap="30%">
          <XAxis dataKey="name" tick={{ fill: "#6b9ab8", fontSize: 11, fontFamily: "Share Tech Mono" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6b9ab8", fontSize: 11, fontFamily: "Share Tech Mono" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Share Tech Mono", color: "#6b9ab8" }} />
          <Bar dataKey="intrusion" fill="#00d4ff" radius={[2,2,0,0]} />
          <Bar dataKey="malware"   fill="#ff3b5c" radius={[2,2,0,0]} />
          <Bar dataKey="phishing"  fill="#ffd600" radius={[2,2,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ThreatPieChart() {
  return (
    <div className="chart-wrap" style={{ height: 200 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%" cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
          >
            {pieData.map((entry, i) => (
              <Cell key={i} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            formatter={(val, name) => [`${val}%`, name]}
          />
          <Legend
            formatter={(value) => <span style={{ color: "#6b9ab8", fontSize: 11, fontFamily: "Share Tech Mono" }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
