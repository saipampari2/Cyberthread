import { createContext, useState, useContext } from "react"
import threats from "../data/threats"

const ThreatContext = createContext()

export function useThreat() {
  return useContext(ThreatContext)
}

export default function ThreatProvider({ children }) {
  const [threatList, setThreatList] = useState(threats)
  const [filter, setFilter] = useState("all")

  const filtered = filter === "all"
    ? threatList
    : threatList.filter(t => t.severity.toLowerCase() === filter)

  const criticalCount = threatList.filter(t => t.severity === "Critical").length
  const highCount     = threatList.filter(t => t.severity === "High").length

  return (
    <ThreatContext.Provider value={{ threatList, filtered, filter, setFilter, criticalCount, highCount }}>
      {children}
    </ThreatContext.Provider>
  )
}
