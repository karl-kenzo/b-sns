import { useState, useEffect } from 'react'
import Login from './components/Login'
import Feed from './components/Feed'

const LOGIN_KEY = import.meta.env.VITE_LOGIN_KEY || 'demo1234'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('xclone_user')
    if (saved) {
      try { setUser(JSON.parse(saved)) } catch { localStorage.removeItem('xclone_user') }
    }
    setLoading(false)
  }, [])

  const login = (username, key) => {
    if (key !== LOGIN_KEY) return false
    const userData = { username, id: Date.now().toString() }
    localStorage.setItem('xclone_user', JSON.stringify(userData))
    setUser(userData)
    return true
  }

  const logout = () => {
    localStorage.removeItem('xclone_user')
    setUser(null)
  }

  if (loading) return null

  return user
    ? <Feed user={user} onLogout={logout} />
    : <Login onLogin={login} />
}
