import React, { useEffect, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { io } from 'socket.io-client'
import { FiSend, FiMessageCircle } from 'react-icons/fi'
import { useAuth } from '../utils/auth'
import api from '../utils/api'
import {
  fetchMessages,
  chatMessageReceived,
  statsUpdated,
  connectionStatusChanged,
} from '../features/chat/chatSlice'

export default function Chat(){
  const { user } = useAuth()
  const dispatch = useDispatch()
  const { messages, stats, status, error } = useSelector((state) => state.chat)
  const [input, setInput] = useState('')
  const socketRef = useRef(null)
  const bottomRef = useRef(null)

  // Load existing history via Redux thunk
  useEffect(() => {
    if (!user) return
    dispatch(fetchMessages())
  }, [user, dispatch])

  // Connect Socket.IO
  useEffect(() => {
    if (!user) return

    // Derive Socket.IO URL from the same base as our REST API so ports always match
    let socketUrl = 'http://localhost:5000'
    try {
      const base = api.defaults.baseURL || ''
      if (base) {
        const url = new URL(base)
        socketUrl = `${url.protocol}//${url.hostname}${url.port ? `:${url.port}` : ''}`
      }
    } catch (e) {
      // fall back to localhost:5000
      socketUrl = 'http://localhost:5000'
    }

    const socket = io(socketUrl, {
      withCredentials: true,
    })
    socketRef.current = socket

    socket.on('connect', () => {
      dispatch(connectionStatusChanged('Connected'))
    })

    socket.on('disconnect', () => {
      dispatch(connectionStatusChanged('Disconnected'))
    })

    socket.on('connect_error', (err) => {
      console.error('Socket connect_error', err)
      dispatch(connectionStatusChanged(`Error: ${err?.message || 'connection error'}`))
    })

    socket.on('chat:message', (msg) => {
      dispatch(chatMessageReceived(msg))
    })

    socket.on('stats:update', (payload) => {
      dispatch(statsUpdated(payload))
    })

    return () => {
      socket.disconnect()
    }
  }, [user])

  // Scroll to bottom on new messages
  useEffect(() => {
    if (bottomRef.current){
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!socketRef.current || !input.trim() || !user) return

    socketRef.current.emit('chat:message', {
      userId: user._id || user.id,
      content: input.trim(),
    })

    setInput('')
  }

  if (!user){
    return (
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Chat</h2>
        <p className="text-gray-600">Please login to use the chat.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded shadow flex flex-col h-[70vh]">
      <div className="border-b px-4 py-3 flex items-center justify-between bg-gray-50">
        <div>
          <div className="flex items-center gap-2">
            <FiMessageCircle className="text-blue-600" />
            <h2 className="text-lg font-semibold">Global Chat</h2>
          </div>
          <p className="text-xs text-gray-500">Status: {status}</p>
          {error && (
            <p className="text-xs text-red-500 mt-1">{error}</p>
          )}
        </div>
        <div className="text-right text-xs text-gray-500">
          {stats ? (
            <>
              <div>Total users: <span className="font-semibold">{stats.totalUsers}</span></div>
              <div>Total messages: <span className="font-semibold">{stats.totalMessages}</span></div>
            </>
          ) : (
            <span>Stats updating...</span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 bg-gray-50">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-4">No messages yet. Start the conversation!</p>
        )}
        {messages.map((m) => {
          const mine = (m.sender?._id || m.sender) === (user._id || user.id)
          return (
            <div
              key={m._id}
              className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs rounded px-3 py-2 text-sm shadow-sm ${
                  mine ? 'bg-blue-600 text-white' : 'bg-white border'
                }`}
              >
                <div className="text-[10px] uppercase tracking-wide opacity-75 mb-1">
                  {m.sender?.username || 'Anon'}
                </div>
                <div>{m.content}</div>
                <div className="mt-1 text-[10px] opacity-60 text-right">
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={sendMessage} className="border-t px-4 py-3 bg-white flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded shadow disabled:opacity-50 flex items-center gap-1"
          disabled={!input.trim()}
        >
          <FiSend />
          <span>Send</span>
        </button>
      </form>
    </div>
  )
}
