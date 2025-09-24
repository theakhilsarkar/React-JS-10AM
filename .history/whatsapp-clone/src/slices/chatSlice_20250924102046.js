import { createSlice } from '@reduxjs/toolkit';


// home
// users --> click --> chat page --> (current user --> click user)


//todo fetch mess


const initialState = {
    isLoding: true,
    error: null,
    chats: []
};

//todo chat slice
const chatSlice = createSlice({
    name: "chats",
    initialState,
    reducers: {},
    extraReducers: (builder) => { }
});