// src/store/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const tokenFromStorage = localStorage.getItem("token");
const userIdFromStorage = localStorage.getItem("userId");
const emailFromStorage = localStorage.getItem("email");

const initialState = {
  token: tokenFromStorage || null,
  userId: userIdFromStorage ? Number(userIdFromStorage) : null,
  email: emailFromStorage || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, userId, email } = action.payload;
      state.token = token;
      state.userId = userId;
      state.email = email;

      // keep in localStorage too
      if (token) localStorage.setItem("token", token);
      if (userId !== undefined && userId !== null) {
        localStorage.setItem("userId", String(userId));
      }
      if (email) localStorage.setItem("email", email);
    },
    logout: (state) => {
      state.token = null;
      state.userId = null;
      state.email = null;
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      localStorage.removeItem("email");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
