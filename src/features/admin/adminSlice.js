import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchAdmins = createAsyncThunk('admin/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/admin')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addAdmin = createAsyncThunk('admin/add', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/admin', data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const toggleAdmin = createAsyncThunk('admin/toggle', async (id, { rejectWithValue }) => {
  try {
    const res = await api.patch(`/admin/${id}/toggle`)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const removeAdmin = createAsyncThunk('admin/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/${id}`)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const adminSlice = createSlice({
  name: 'admin',
  initialState: { admins: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmins.pending, (state) => { state.loading = true })
      .addCase(fetchAdmins.fulfilled, (state, action) => { state.loading = false; state.admins = action.payload })
      .addCase(fetchAdmins.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(addAdmin.fulfilled, (state, action) => { state.admins.unshift(action.payload) })
      .addCase(toggleAdmin.fulfilled, (state, action) => {
        const found = state.admins.find(a => a._id === action.payload.id)
        if (found) found.isActive = action.payload.isActive
      })
      .addCase(removeAdmin.fulfilled, (state, action) => {
        state.admins = state.admins.filter(a => a._id !== action.payload)
      })
  }
})

export default adminSlice.reducer