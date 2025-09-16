import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // past, presence, future
  // pending,fullfilled,rejected
  users: [], // users stored in firestore
  isLoading: true, // to handle data delay
  error: null,
};
createSlice();

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {}, // syncronous process
  extraReducers: {}, // asyncronous process
});
