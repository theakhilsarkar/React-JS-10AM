import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // past, presence, future
  // pending,fullfilled,rejected
  users: [], // users stored in firestore
  isLoading: true, // to handle data delay
  error: null,
};

const userSlice = createSlice({
    'users',
    initialState,
    reducers:{},
    extraReducers:{}
});
