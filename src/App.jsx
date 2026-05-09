import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import AuthProvider from "./context/AuthContext"
import ThreatProvider from "./context/ThreatContext"
import ProtectedRoute from "./routes/ProtectedRoute"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Feed from "./pages/Feed"

function App() {
  return (
    <AuthProvider>
      <ThreatProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />

            <Route path="/feed" element={
              <ProtectedRoute><Feed /></ProtectedRoute>
            } />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThreatProvider>
    </AuthProvider>
  )
}

export default App
