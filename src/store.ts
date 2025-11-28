import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./features/user/userSlice";
export const store = configureStore({
  reducer: todoReducer,
});
