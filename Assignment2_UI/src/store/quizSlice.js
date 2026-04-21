import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3000/quizzes';

// Các hàm xử lý API bất đồng bộ
export const fetchQuizzes = createAsyncThunk('quiz/fetchQuizzes', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const createQuiz = createAsyncThunk('quiz/createQuiz', async (quizData, { getState }) => {
  const { token } = getState().auth;
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.post(API_URL, quizData, config);
  return response.data;
});

export const deleteQuiz = createAsyncThunk('quiz/deleteQuiz', async (id, { getState }) => {
  const { token } = getState().auth;
  const config = { headers: { Authorization: `Bearer ${token}` } };
  await axios.delete(`${API_URL}/${id}`, config);
  return id;
});

export const updateQuiz = createAsyncThunk('quiz/updateQuiz', async ({ id, quizData }, { getState }) => {
  const { token } = getState().auth;
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.put(`${API_URL}/${id}`, quizData, config);
  return response.data;
});

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(createQuiz.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteQuiz.fulfilled, (state, action) => {
        state.list = state.list.filter((quiz) => quiz._id !== action.payload);
      })
      .addCase(updateQuiz.fulfilled, (state, action) => {
        const index = state.list.findIndex((q) => q._id === action.payload._id);
        if (index !== -1) state.list[index] = action.payload;
      });
  },
});

export default quizSlice.reducer;
