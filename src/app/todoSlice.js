import { createSlice } from "@reduxjs/toolkit";

const getTodosFromLocal = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

const initialState = {
  todos: getTodosFromLocal(),
  filter: "all", 
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((item) => item.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    toggleStatus: (state, action) => {
      const todo = state.todos.find((i) => i.id === action.payload);
      if (todo) todo.completed = !todo.completed;
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find((i) => i.id === id);
      if (todo) {
        todo.text = text;
        todo.editedAt = new Date().toLocaleString();
      }
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, deleteTodo, toggleStatus, editTodo, setFilter } =
  todoSlice.actions;

export default todoSlice.reducer;
