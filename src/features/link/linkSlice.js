import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchLinks = createAsyncThunk(
  "link/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await api.get("/links", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const addLink = createAsyncThunk(
  "link/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post("/links", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const deleteLink = createAsyncThunk(
  "link/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/links/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

export const updateLink = createAsyncThunk(
  "link/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/links/${id}`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

const linkSlice = createSlice({
  name: "link",
  initialState: { links: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLinks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLinks.fulfilled, (state, action) => {
        state.loading = false;
        state.links = action.payload;
      })
      .addCase(fetchLinks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addLink.fulfilled, (state, action) => {
        state.links.unshift(action.payload);
      })
      .addCase(deleteLink.fulfilled, (state, action) => {
        state.links = state.links.filter((l) => l._id !== action.payload);
      })
      .addCase(updateLink.fulfilled, (state, action) => {
        const index = state.links.findIndex(
          (l) => l._id === action.payload._id,
        );
        if (index !== -1) state.links[index] = action.payload;
      });
  },
});

export default linkSlice.reducer;
