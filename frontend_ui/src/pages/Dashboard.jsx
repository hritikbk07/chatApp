import React, { useEffect, useState } from 'react'
import { useAuth } from '../utils/auth'
import api from '../utils/api'

export default function Dashboard(){
  const { user, logout } = useAuth()
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStats = async () => {
      if (!user || user.role !== 'admin') return
      try {
        const res = await api.get('/stats')
        setStats(res.data)
      } catch (e){
        setError('Could not load stats (admin only).')
      }
    }
    fetchStats()
  }, [user])

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Dashboard</h2>
        {user && (
          <button
            className="px-3 py-2 bg-red-500 text-white rounded text-sm"
            onClick={logout}
          >
            Logout
          </button>
        )}
      </div>

      {user ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="border rounded p-4 bg-gray-50">
            <h3 className="font-semibold mb-2">Profile</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>

          {user.role === 'admin' && (
            <div className="border rounded p-4 bg-gray-50">
              <h3 className="font-semibold mb-2">Chat & User Stats</h3>
              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
              {stats ? (
                <div className="space-y-1">
                  <p><strong>Total users:</strong> {stats.totalUsers}</p>
                  <p><strong>Total messages:</strong> {stats.totalMessages}</p>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Stats available for admins.</p>
              )}
            </div>
          )}
        </div>
      ) : (
        <p className="mt-4 text-gray-600">You are not logged in.</p>
      )}
    </div>
  )
}
