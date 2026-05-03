import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchPapers = createAsyncThunk(
  "paper/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await api.get("/papers", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const uploadPaper = createAsyncThunk(
  "paper/upload",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post("/papers", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const updatePaper = createAsyncThunk(
  "paper/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/papers/${id}`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const deletePaper = createAsyncThunk(
  "paper/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/papers/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

const paperSlice = createSlice({
  name: "paper",
  initialState: { papers: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPapers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPapers.fulfilled, (state, action) => {
        state.loading = false;
        state.papers = action.payload;
      })
      .addCase(fetchPapers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(uploadPaper.fulfilled, (state, action) => {
        state.papers.unshift(action.payload);
      })
      .addCase(deletePaper.fulfilled, (state, action) => {
        state.papers = state.papers.filter((p) => p._id !== action.payload);
      })
      .addCase(updatePaper.fulfilled, (state, action) => {
        const index = state.papers.findIndex(
          (p) => p._id === action.payload._id,
        );
        if (index !== -1) state.papers[index] = action.payload;
      });
  },
});

export default paperSlice.reducer;
