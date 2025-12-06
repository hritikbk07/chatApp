import axios from 'axios'

// Point to your Node backend API (vidtube/chat backend)
const BASE = 'http://localhost:5000/api'  || 'http://localhost:5001/api'

const api = axios.create({
  baseURL: BASE,
  headers: {
    'Content-Type': 'application/json'
  },
  // allow cookies if you ever rely on them
  withCredentials: true
})

// Attach token if present (Authorization: Bearer ...)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Unwrap ApiResponse from backend so `res.data` is the actual payload
// Backend shape: { statusCode, data, message, success }
api.interceptors.response.use(
  (response) => {
    if (
      response &&
      response.data &&
      typeof response.data === 'object' &&
      Object.prototype.hasOwnProperty.call(response.data, 'data')
    ) {
      // eslint-disable-next-line no-param-reassign
      response.data = response.data.data
    }
    return response
  },
  (error) => Promise.reject(error)
)

export default api
