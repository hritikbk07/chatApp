import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../utils/api'

export default function UserDetails(){
  const { id } = useParams()
  const nav = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=> {
    api.get(`/users/${id}`)
      .then(res => setUser(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  const remove = async () => {
    if (!confirm('Delete this user?')) return
    await api.delete(`/users/${id}`)
    nav('/admin/users')
  }

  if (loading) return <p>Loading...</p>
  if (!user) return <p>User not found</p>

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold">User Details</h2>
      <div className="mt-4 space-y-2">
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role || 'user'}</p>
        <div className="mt-4 space-x-2">
          <button onClick={remove} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
        </div>
      </div>
    </div>
  )
}
