import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchMessages = createAsyncThunk('chat/fetchMessages', async () => {
  const res = await api.get('/messages')
  return res.data || []
})

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [],
    stats: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    chatMessageReceived: (state, action) => {
      state.messages.push(action.payload)
    },
    statsUpdated: (state, action) => {
      state.stats = action.payload
    },
    connectionStatusChanged: (state, action) => {
      state.status = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.messages = action.payload
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { chatMessageReceived, statsUpdated, connectionStatusChanged } = chatSlice.actions

export default chatSlice.reducer
