
import { Analytics } from '@vercel/analytics/react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Register from './pages/Register'

import { AuthContext } from './context/AuthContext'

import './App.css'

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useContext(AuthContext)

  if (loading) {
    return <p>Checking authentication...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        Made with ❤️ by <strong>Prem Tekwani</strong>
      </p>

      <a href="mailto:premtekwani16@gmail.com">
        premtekwani16@gmail.com
      </a>

      <p className="footer-copyright">
        © {new Date().getFullYear()} TaskPilot. All rights reserved.
      </p>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

      <Analytics />
    </>
  )
}

export default App
