import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchMaterials = createAsyncThunk('material/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/materials', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const uploadMaterial = createAsyncThunk('material/upload', async (formData, { rejectWithValue }) => {
  try {
    const res = await api.post('/materials', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const deleteMaterial = createAsyncThunk('material/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/materials/${id}`)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const materialSlice = createSlice({
  name: 'material',
  initialState: { materials: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMaterials.pending, (state) => { state.loading = true })
      .addCase(fetchMaterials.fulfilled, (state, action) => { state.loading = false; state.materials = action.payload })
      .addCase(fetchMaterials.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(uploadMaterial.fulfilled, (state, action) => { state.materials.unshift(action.payload) })
      .addCase(deleteMaterial.fulfilled, (state, action) => {
        state.materials = state.materials.filter(m => m._id !== action.payload)
      })
  }
})

export default materialSlice.reducer