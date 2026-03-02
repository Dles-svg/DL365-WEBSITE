import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Games from './pages/Games'
import Wallet from './pages/Wallet'
import Streaming from './pages/Streaming'
import Marketplace from './pages/Marketplace'
import Admin from './pages/Admin'
import Downloads from './pages/Downloads'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/games" element={<Games />} />
              <Route path="/compute" element={<Navigate to="/marketplace" replace />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/streaming" element={<Streaming />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
