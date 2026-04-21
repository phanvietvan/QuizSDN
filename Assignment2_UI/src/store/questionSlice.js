import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const Q_URL = 'http://localhost:3000/questions';

export const fetchQuestions = createAsyncThunk('questions/fetchAll', async () => {
  const res = await axios.get(Q_URL);
  return res.data;
});

export const createQuestion = createAsyncThunk('questions/create', async (data, { getState }) => {
  const { token } = getState().auth;
  const res = await axios.post(Q_URL, data, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const updateQuestion = createAsyncThunk('questions/update', async ({ id, data }, { getState }) => {
  const { token } = getState().auth;
  const res = await axios.put(`${Q_URL}/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const deleteQuestion = createAsyncThunk('questions/delete', async (id, { getState }) => {
  const { token } = getState().auth;
  await axios.delete(`${Q_URL}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return id;
});

const questionSlice = createSlice({
  name: 'questions',
  initialState: { list: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(createQuestion.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(updateQuestion.fulfilled, (state, action) => {
        const i = state.list.findIndex(q => q._id === action.payload._id);
        if (i !== -1) state.list[i] = action.payload;
      })
      .addCase(deleteQuestion.fulfilled, (state, action) => {
        state.list = state.list.filter(q => q._id !== action.payload);
      });
  }
});

export default questionSlice.reducer;
