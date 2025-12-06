import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import Users from './pages/admin/Users'
import UserDetails from './pages/admin/UserDetails'
import Chat from './pages/Chat'
import { AuthProvider } from './utils/auth'

export default function App(){
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="font-bold">Frontend UI</Link>
            <div className="space-x-3">
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/chat" className="text-sm">Chat</Link>
              <Link to="/admin/users" className="text-sm">Admin</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/users/:id" element={<UserDetails />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
