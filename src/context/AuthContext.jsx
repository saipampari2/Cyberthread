import { createContext, useState, useContext } from "react"

export const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("cyber_user")
    return stored ? JSON.parse(stored) : null
  })

  const login = (email, role = "Analyst") => {
    const userData = { email, role, name: email.split("@")[0] }
    setUser(userData)
    localStorage.setItem("cyber_user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("cyber_user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
