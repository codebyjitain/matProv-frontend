import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchStats = createAsyncThunk('stats/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/stats')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch stats')
  }
})

const statsSlice = createSlice({
  name: 'stats',
  initialState: {
    data: { branches: 0, subjects: 0, materials: 0, papers: 0, links: 0, admins: 0 },
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => { state.loading = true })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

export default statsSlice.reducer