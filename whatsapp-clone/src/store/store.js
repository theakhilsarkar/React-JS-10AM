import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import chatReducer from "../slices/chatSlice";

export const store = configureStore({
  reducer: {
    users: userReducer,
    chats: chatReducer
  },
});
