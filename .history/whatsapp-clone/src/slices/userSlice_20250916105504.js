import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDocs, collection } from "firebase/firestore";
import { store } from "../firebase/firebase";

// todo fetch users
// syntax - mainState/processName
// ex. users/fetchProducts
const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const querySnapshot = await getDocs(collection(store, "users"));
  const users = querySnapshot.docs.map((doc) => doc.data());
  return users;
});
// todo add users
// todo update users
// todo delete users

const initialState = {
  // past, presence, future
  // pending,fullfilled,rejected
  users: [], // users stored in firestore
  isLoading: true, // to handle data delay
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {}, // syncronous process
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchUsers.pending, (state, action) => {
        state.error = "Cant fetch users !!";
      });
  }, // asyncronous process
});

export default userSlice.reducer;
export fetchUsers
