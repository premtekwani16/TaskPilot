
import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        TaskPilot
      </Link>

      <Link to="/">Home</Link>

      {isAuthenticated && (
        <Link to="/dashboard">Dashboard</Link>
      )}

      <Link to="/about">About</Link>

      {isAuthenticated ? (
        <>
          <span className="nav-user">
            Hi, {user.name}
          </span>

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar
