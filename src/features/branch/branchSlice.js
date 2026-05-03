import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchBranches = createAsyncThunk('branch/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/branches')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addBranch = createAsyncThunk('branch/add', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/branches', data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const updateBranch = createAsyncThunk('branch/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await api.put(`/branches/${id}`, data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const deleteBranch = createAsyncThunk('branch/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/branches/${id}`)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const branchSlice = createSlice({
  name: 'branch',
  initialState: { branches: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBranches.pending, (state) => { state.loading = true })
      .addCase(fetchBranches.fulfilled, (state, action) => { state.loading = false; state.branches = action.payload })
      .addCase(fetchBranches.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(addBranch.fulfilled, (state, action) => { state.branches.push(action.payload) })
      .addCase(updateBranch.fulfilled, (state, action) => {
        const index = state.branches.findIndex(b => b._id === action.payload._id)
        if (index !== -1) state.branches[index] = action.payload
      })
      .addCase(deleteBranch.fulfilled, (state, action) => {
        state.branches = state.branches.filter(b => b._id !== action.payload)
      })
  }
})

export default branchSlice.reducer