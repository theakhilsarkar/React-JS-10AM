import moduleName from 'module'

const initialState = {
  // past, presence, future
  // pending,fullfilled,rejected
  users: [], // users stored in firestore
  isLoading: true, // to handle data delay
  error: null,
};

const userSlice = createSlice