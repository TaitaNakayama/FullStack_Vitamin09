import { configureStore, createSlice } from '@reduxjs/toolkit';

// 1. Initial state: empty list of tasks
const initialState = [];

// 2. Create a slice with reducers for add/delete
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      // action.payload will be the task text (a string)
      state.push(action.payload);
    },
    deleteTask: (state, action) => {
      // action.payload will be the index of the task to delete
      const index = action.payload;
      state.splice(index, 1);
    }
  }
});

// 3. Export the actions so components can dispatch them
export const { addTask, deleteTask } = tasksSlice.actions;

// 4. Create and export the store
export const store = configureStore({
  reducer: {
    tasks: tasksSlice.reducer
  }
});
