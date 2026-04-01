import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import taskService from "./taskService"

const initialState = {
  tasks: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: ""
}

// 🔥 CREATE TASK
export const createTask = createAsyncThunk(
  "TASK/CREATE",
  async (taskData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token
      return await taskService.createTask(taskData, token)
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

// 🔥 GET TASKS
export const getTasks = createAsyncThunk(
  "TASK/GET",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token
      return await taskService.getTasks(token)
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

// 🔥 UPDATE TASK
export const updateTask = createAsyncThunk(
  "TASK/UPDATE",
  async ({ id, taskData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token
      return await taskService.updateTask(id, taskData, token)
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

// 🔥 DELETE TASK
export const deleteTask = createAsyncThunk(
  "TASK/DELETE",
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token
      await taskService.deleteTask(id, token)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

// 🔥 SLICE
const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false
      state.isSuccess = false
      state.isError = false
      state.message = ""
    }
  },
  extraReducers: (builder) => {
    builder

      // CREATE
      .addCase(createTask.pending, (state) => {
        state.isLoading = true
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.tasks.push(action.payload)
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })

      // GET
      .addCase(getTasks.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.tasks = action.payload
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })

      // UPDATE
      .addCase(updateTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.map(task =>
          task._id === action.payload._id ? action.payload : task
        )
      })

      // DELETE
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(task => task._id !== action.payload)
      })
  }
})

export const { reset } = taskSlice.actions
export default taskSlice.reducer