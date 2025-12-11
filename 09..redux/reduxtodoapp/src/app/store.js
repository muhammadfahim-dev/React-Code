import { configureStore } from "@reduxjs/toolkit"
import todosReducer from "../features/todo/todoslice.js"

export const store = configureStore({
    reducer: { todo: todosReducer }
})