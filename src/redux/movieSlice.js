import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "https://movielist-6uf1.onrender.com/movies";

export const fetchMovies = createAsyncThunk("movies/fetch", async () => {
  const res = await axios.get(API);
  return res.data;
});

export const addMovie = createAsyncThunk("movies/add", async (movie) => {
  const res = await axios.post(API, movie);
  return res.data;
});

export const updateMovie = createAsyncThunk("movies/update", async (movie) => {
  const res = await axios.put(`${API}/${movie.id}`, movie);
  return res.data;
});

export const deleteMovie = createAsyncThunk("movies/delete", async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
});

const movieSlice = createSlice({
  name: "movies",
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(addMovie.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        const index = state.list.findIndex((m) => m.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.list = state.list.filter((m) => m.id !== action.payload);
      });
  },
});

export default movieSlice.reducer;
