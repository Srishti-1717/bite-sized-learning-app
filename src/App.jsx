import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Landing from './pages/Landing'
import LearnerFeed from './pages/LearnerFeed'
import CreatorDashboard from './pages/CreatorDashboard'
import Playlists from './pages/Playlists'
import MicroCourseView from './pages/MicroCourseView'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('user')
    const savedRole = localStorage.getItem('userRole')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setUserRole(savedRole)
    }
  }, [])

  const handleLogin = (role) => {
    const newUser = {
      id: Date.now(),
      name: role === 'learner' ? 'Alex Learner' : 'Sarah Creator',
      email: role === 'learner' ? 'alex@example.com' : 'sarah@example.com',
    }
    setUser(newUser)
    setUserRole(role)
    localStorage.setItem('user', JSON.stringify(newUser))
    localStorage.setItem('userRole', role)
  }

  const handleLogout = () => {
    setUser(null)
    setUserRole(null)
    localStorage.removeItem('user')
    localStorage.removeItem('userRole')
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            user ? (
              <Navigate to={userRole === 'creator' ? '/creator' : '/feed'} replace />
            ) : (
              <Landing onLogin={handleLogin} />
            )
          } 
        />
        <Route 
          path="/feed" 
          element={
            user && userRole === 'learner' ? (
              <LearnerFeed user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/creator" 
          element={
            user && userRole === 'creator' ? (
              <CreatorDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/playlists" 
          element={
            user && userRole === 'learner' ? (
              <Playlists user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/course/:id" 
          element={
            user && userRole === 'learner' ? (
              <MicroCourseView user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
      </Routes>
    </Router>
  )
}

export default App

