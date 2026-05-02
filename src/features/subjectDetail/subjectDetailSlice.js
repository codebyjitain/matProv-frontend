import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchSubjectDetail = createAsyncThunk('subjectDetail/fetch', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/subjects/${id}`)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchSubjectMaterials = createAsyncThunk('subjectDetail/materials', async (subjectId, { rejectWithValue }) => {
  try {
    const res = await api.get('/materials', { params: { subjectId } })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchSubjectPapers = createAsyncThunk('subjectDetail/papers', async (subjectId, { rejectWithValue }) => {
  try {
    const res = await api.get('/papers', { params: { subjectId } })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchSubjectLinks = createAsyncThunk('subjectDetail/links', async (subjectId, { rejectWithValue }) => {
  try {
    const res = await api.get('/links', { params: { subjectId } })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const subjectDetailSlice = createSlice({
  name: 'subjectDetail',
  initialState: {
    subject: null,
    materials: [],
    papers: [],
    links: [],
    loading: { subject: false, materials: false, papers: false, links: false }
  },
  reducers: {
    clearSubjectDetail: (state) => {
      state.subject = null
      state.materials = []
      state.papers = []
      state.links = []
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjectDetail.pending, (state) => { state.loading.subject = true })
      .addCase(fetchSubjectDetail.fulfilled, (state, action) => { state.loading.subject = false; state.subject = action.payload })
      .addCase(fetchSubjectDetail.rejected, (state) => { state.loading.subject = false })

      .addCase(fetchSubjectMaterials.pending, (state) => { state.loading.materials = true })
      .addCase(fetchSubjectMaterials.fulfilled, (state, action) => { state.loading.materials = false; state.materials = action.payload })
      .addCase(fetchSubjectMaterials.rejected, (state) => { state.loading.materials = false })

      .addCase(fetchSubjectPapers.pending, (state) => { state.loading.papers = true })
      .addCase(fetchSubjectPapers.fulfilled, (state, action) => { state.loading.papers = false; state.papers = action.payload })
      .addCase(fetchSubjectPapers.rejected, (state) => { state.loading.papers = false })

      .addCase(fetchSubjectLinks.pending, (state) => { state.loading.links = true })
      .addCase(fetchSubjectLinks.fulfilled, (state, action) => { state.loading.links = false; state.links = action.payload })
      .addCase(fetchSubjectLinks.rejected, (state) => { state.loading.links = false })
  }
})

export const { clearSubjectDetail } = subjectDetailSlice.actions
export default subjectDetailSlice.reducer