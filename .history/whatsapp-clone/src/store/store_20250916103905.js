import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";

configureStore({
  reducer: {
    userReducer: userReducer,
  },
});
