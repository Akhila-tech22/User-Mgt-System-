import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import axios from 'axios';

export const AdminLoginPage = createAsyncThunk(
    'admin/login',
    async(credentials , {rejectWithValue }) => {
        try{
            
            const res = await axios.post('http://localhost:3001/admin/login', credentials);
            return res.data;

        }catch(error) {
               return rejectWithValue(
             error.response?.data?.message || "Login failed"
);
        }
    }
)

const adminAuth = createSlice({
    name: 'adminAuth',
    initialState : {
        error : null,
        loading : false,
        isAuthenticated : localStorage.getItem("adminToken") ? true : false,
        adminToken : JSON.parse(localStorage.getItem("adminToken")) || null,
        admin : JSON.parse(localStorage.getItem("admin")) || null

    },
    reducers :{
        clearError : (state) => {
            state.error = null;
        },
        logout : (state) => {
            state.error = null;
            state.loading = false;
            state.admin = null;
            state.adminToken = null;
            state.isAuthenticated = false;
            localStorage.removeItem("adminToken");
            localStorage.removeItem("admin");
        }
       
    },

    extraReducers :(builder) => {
        builder 
        .addCase(AdminLoginPage.pending, (state) => {
            state.error = null;
            state.loading = true;
            
        })
        .addCase(AdminLoginPage.fulfilled, (state , action) => {
            const {admin , adminToken} = action.payload;
            state.error = null;
            state.loading = false;
            state.adminToken = adminToken;
            state.admin = admin;
            state.isAuthenticated = true;
            localStorage.setItem("adminToken" , JSON.stringify(adminToken));
            localStorage.setItem("admin", JSON.stringify(admin));
        } )
        .addCase(AdminLoginPage.rejected , (state, action) => {
            state.error =  action.payload || "something went Wrong!";
            state.loading = false;
            state.isAuthenticated = false;
            
        })
    }

})

export const {clearError , logout} = adminAuth.actions;
export default adminAuth.reducer;