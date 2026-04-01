import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import authService from './authService';

let userExist = JSON.parse(localStorage.getItem('user'))

const initialState = {
    user: userExist ? userExist:null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}


// 🔥 REGISTER
export const registerUser = createAsyncThunk(
    "AUTH/REGISTER",
    async (formData, thunkAPI) => {
        try {
            return await authService.register(formData)
        } catch (error) {
            let message = error.response.data.message
            return thunkAPI.rejectWithValue(message)
        }
    }
)


// 🔥 LOGIN
export const loginUser = createAsyncThunk(
    "AUTH/LOGIN",
    async (formData, thunkAPI) => {
        try {
            return await authService.login(formData)
        } catch (error) {
            let message = error.response.data.message
            return thunkAPI.rejectWithValue(message)
        }
    }
)


// 🔥 LOGOUT
export const logoutUser = createAsyncThunk(
    "AUTH/LOGOUT",
    async () => {
        localStorage.removeItem("user")
    }
)


// 🔥 SLICE
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            // REGISTER
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.user = null
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.user = action.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            // LOGOUT
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null
                state.isSuccess = false
            })
    }
});

export const { } = authSlice.actions
export default authSlice.reducer