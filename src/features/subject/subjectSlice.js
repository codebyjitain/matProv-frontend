import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchSubjects = createAsyncThunk('subject/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/subjects', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addSubject = createAsyncThunk('subject/add', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/subjects', data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const deleteSubject = createAsyncThunk('subject/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/subjects/${id}`)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const subjectSlice = createSlice({
  name: 'subject',
  initialState: { subjects: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjects.pending, (state) => { state.loading = true })
      .addCase(fetchSubjects.fulfilled, (state, action) => { state.loading = false; state.subjects = action.payload })
      .addCase(fetchSubjects.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(addSubject.fulfilled, (state, action) => { state.subjects.push(action.payload) })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.subjects = state.subjects.filter(s => s._id !== action.payload)
      })
  }
})

export default subjectSlice.reducer