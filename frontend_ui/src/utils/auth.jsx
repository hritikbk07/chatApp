import React, { createContext, useContext, useState, useEffect } from 'react'
import api from './api'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token){
      api.get('/users/me').then(res => {
        setUser(res.data)
      }).catch(() => {
        localStorage.removeItem('token')
        setUser(null)
      }).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    // after response interceptor, res.data is { user, token }
    const token = res.data?.token || ''
    if (token) localStorage.setItem('token', token)
    const me = await api.get('/users/me')
    setUser(me.data)
    return me.data
  }

  const register = async (payload) => {
    // map to backend shape: username instead of name
    const res = await api.post('/auth/register', {
      username: payload.name,
      email: payload.email,
      password: payload.password
    })
    return res.data
  }

  const logout = async () => {
    try { await api.post('/auth/logout') } catch(e) {}
    localStorage.removeItem('token')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>
    {children}
  </AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
