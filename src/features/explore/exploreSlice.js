import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchExploreMaterials = createAsyncThunk('explore/materials', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/materials', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchExplorePapers = createAsyncThunk('explore/papers', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/papers', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchExploreLinks = createAsyncThunk('explore/links', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/links', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchExploreSubjects = createAsyncThunk('explore/subjects', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/subjects', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchExploreBranches = createAsyncThunk('explore/branches', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/branches')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const exploreSlice = createSlice({
  name: 'explore',
  initialState: {
    materials: [],
    papers: [],
    links: [],
    subjects: [],
    branches: [],
    loading: { materials: false, papers: false, links: false, subjects: false, branches: false }
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExploreMaterials.pending, (state) => { state.loading.materials = true })
      .addCase(fetchExploreMaterials.fulfilled, (state, action) => { state.loading.materials = false; state.materials = action.payload })
      .addCase(fetchExploreMaterials.rejected, (state) => { state.loading.materials = false })

      .addCase(fetchExplorePapers.pending, (state) => { state.loading.papers = true })
      .addCase(fetchExplorePapers.fulfilled, (state, action) => { state.loading.papers = false; state.papers = action.payload })
      .addCase(fetchExplorePapers.rejected, (state) => { state.loading.papers = false })

      .addCase(fetchExploreLinks.pending, (state) => { state.loading.links = true })
      .addCase(fetchExploreLinks.fulfilled, (state, action) => { state.loading.links = false; state.links = action.payload })
      .addCase(fetchExploreLinks.rejected, (state) => { state.loading.links = false })

      .addCase(fetchExploreSubjects.pending, (state) => { state.loading.subjects = true })
      .addCase(fetchExploreSubjects.fulfilled, (state, action) => { state.loading.subjects = false; state.subjects = action.payload })
      .addCase(fetchExploreSubjects.rejected, (state) => { state.loading.subjects = false })

      .addCase(fetchExploreBranches.pending, (state) => { state.loading.branches = true })
      .addCase(fetchExploreBranches.fulfilled, (state, action) => { state.loading.branches = false; state.branches = action.payload })
      .addCase(fetchExploreBranches.rejected, (state) => { state.loading.branches = false })
  }
})

export default exploreSlice.reducer