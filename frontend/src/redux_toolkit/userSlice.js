import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import axios from 'axios';


export const userRegister = createAsyncThunk(
    'user/register',
    async(credentials , {rejectWithValue}) => {
        try{
            const res = await axios.post('http://localhost:3001/user/register', credentials);
            return res.data;
        }catch(error) {
            return rejectWithValue(
             error.response?.data?.message || "Register failed"
            );
        }
    }
)

export const userLogin = createAsyncThunk(
    'user/login',
    async(credentials , {rejectWithValue}) => {
        try{
            const res = await axios.post('http://localhost:3001/user/login', credentials);
            return res.data;
        }catch(error) {
            return rejectWithValue(
                error.response?.data?.message || "login failed"
            )
        }
    }
)

export const userEdit = createAsyncThunk(
  "user/edit",
  async ({ name, email, id }, { rejectWithValue }) => {
    try {

      const token = JSON.parse(localStorage.getItem("userToken"));

      const res = await axios.post(
        "http://localhost:3001/user/edit",
        { name, email, id },   
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Edit failed"
      );
    }
  }
);

export const userUpload = createAsyncThunk(
    'user/uploadImg',
     async ({ formData}, { rejectWithValue }) => {
        try{
            const token = JSON.parse(localStorage.getItem("userToken"));
            let res= await axios.post("http://localhost:3001/user/uploadImg",
                formData,
                {headers :{ Authorization: `Bearer ${token}`}},
            )
            return res.data;
        }catch(error) {
            return rejectWithValue(
        error.response?.data?.message || "Edit failed"
      );
        }
     }
        

)

export const removeUpload = createAsyncThunk(
    'user/removeImg',
    async({id}, {rejectWithValue}) => {
        try{
            const token = JSON.parse(localStorage.getItem("userToken"));
            const res = await axios.post("http://localhost:3001/user/removeImg",
                {id},
                 {headers :{ Authorization: `Bearer ${token}`}}
            )
            return res.data;
        }catch(error) {
            return rejectWithValue(
        error.response?.data?.message || "Edit failed"
      );
        }
    }
)


const userAuth = createSlice({
    name: 'userAuth',
    initialState : {
        loading : false,
        error : null,
       isAuthenticated : localStorage.getItem("userToken") ? true : false,
        userToken : JSON.parse(localStorage.getItem("userToken")) || null,
        user : JSON.parse(localStorage.getItem("user")) || null
    
    },
    reducers: {
        clearError : (state) => {
            state.error = null;
        },

        logout : (state) => {
            state.loading=  false;
            state.isAuthenticated = false;
            state.userToken = null;
            state.user =null;
            state.error = null;
            localStorage.removeItem("userToken")
            localStorage.removeItem("user")

        }
    },
    extraReducers : (builder) => {
        builder
        .addCase(userRegister.pending , (state) => {
            state.loading = true;
            state.error = null;
        }) 
        .addCase(userRegister.fulfilled , (state, action) => {
            const {userToken , user} = action.payload;
            state.loading = false;
            state.error = null;
            state.user = user;
            state.userToken = userToken;
            state.isAuthenticated = true;
            localStorage.setItem("userToken", JSON.stringify(userToken))
            localStorage.setItem("user", JSON.stringify(user))

        })
        .addCase(userRegister.rejected , (state, action) => {
            const {error} = action.payload;
            state.error = error;
            state.loading = false;
            state.isAuthenticated = false;
        })

        /* userLogin*/
        .addCase(userLogin.pending , (state) => {
            state.loading = false;
            state.error = null;
        })
        .addCase(userLogin.fulfilled, (state , action) => {
            const {user, userToken} = action.payload;
            state.isAuthenticated = true;
            state.loading = false;
            state.user = user;
            state.userToken = userToken;
            state.error = null;

            localStorage.setItem("userToken", JSON.stringify(userToken))
            localStorage.setItem("user", JSON.stringify(user))
        })
        .addCase(userLogin.rejected , (state , action) => {
            state.error = action.payload;
            state.loading = false;
            state.isAuthenticated = false;
        }) 
        /* edit */
        .addCase(userEdit.pending , (state) => {
            state.error = null;
        })
        .addCase(userEdit.fulfilled, (state, action) => {
            const {user} = action.payload;
            state.user = user;
            state.error = null;

            
            localStorage.setItem("user", JSON.stringify(user))
        })
         .addCase(userEdit.rejected , (state , action) => {
            state.error = action.payload;
            state.isAuthenticated = false;
        }) 

        /*upload */

        .addCase(userUpload.pending , (state) => {
             state.error = null;
        })
        .addCase(userUpload.fulfilled, (state , action) => {
            state.user = action.payload.user
           localStorage.setItem("user", JSON.stringify(action.payload.user))
        })
        .addCase(userUpload.rejected, (state, action) => {
            state.error = action.payload;
        })
        
        /* remove */

        .addCase(removeUpload.pending , (state) => {
            state.error = null;
        })
            .addCase(removeUpload.fulfilled , (state, action) => {
                state.user = action.payload.user
                localStorage.setItem("user", JSON.stringify(action.payload.user))
            })
        .addCase(removeUpload.rejected , (state, action) => {
            state.error = action.payload;
        })
    }
})

export default userAuth.reducer;
export const {clearError , logout} = userAuth.actions;