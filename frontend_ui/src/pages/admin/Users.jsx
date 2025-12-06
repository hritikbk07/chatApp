import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

export default function Users(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=> {
    api.get('/users')
      .then(res => setUsers(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold">Users</h2>
      {loading ? <p>Loading...</p> : (
        <div className="mt-4">
          {users.length === 0 ? <p>No users found</p> : (
            <table className="w-full table-auto">
              <thead><tr><th className="text-left">Name</th><th className="text-left">Email</th><th></th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id || u.id} className="border-t">
                    <td className="py-2">{u.username}</td>
                    <td>{u.email}</td>
                    <td><Link to={`/admin/users/${u._id || u.id}`} className="text-blue-600">View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
