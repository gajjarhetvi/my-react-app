import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api/client';

const savedUser = JSON.parse(localStorage.getItem('gb_user') || 'null');

export const login = createAsyncThunk('auth/login', async ({ username, password }) => {
  const data = await api.login({ username, password });   // { token, user }
  localStorage.setItem('gb_token', data.token);
  localStorage.setItem('gb_user', JSON.stringify(data.user));
  return data.user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null;
      localStorage.removeItem('gb_token');
      localStorage.removeItem('gb_user');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending,   (s) => { s.status = 'loading'; s.error = null; })
      .addCase(login.fulfilled, (s, a) => { s.status = 'succeeded'; s.user = a.payload; })
      .addCase(login.rejected,  (s, a) => { s.status = 'failed'; s.error = a.error.message; });
  },
});

export const { logout } = authSlice.actions;
export const selectUser = (state) => state.auth.user;
export const selectIsLoggedIn = (state) => Boolean(state.auth.user);
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
export default authSlice.reducer;