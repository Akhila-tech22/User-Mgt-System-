    import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
    import axios from "axios";


    export const fetchData = createAsyncThunk(
        'admin/fetchData',
        async (search = '', {getState, rejectWithValue}) => {  // dispatch(fetchData(data))
            try{
                const { adminToken } = getState().adminAuth;
                console.log("TOKEN FROM REDUX:", adminToken);
                let res = await axios.get(`http://localhost:3001/admin/fetchData?search=${search}`,
                    {headers : {Authorization : `Bearer ${adminToken}`}}
                )
                return res.data;
            }catch(error) {
                return rejectWithValue(
                error.response?.data?.message || "Data fetch failed"
                )
            }
        }
    )

    export const addData = createAsyncThunk(
        'admin/addData',
        async (data,{getState, rejectWithValue}) => {
            try{
                await new Promise(resolve => setTimeout(resolve, 500));
                const {adminToken} = getState().adminAuth
                const res = await axios.post('http://localhost:3001/admin/addData', data,
                    {headers : {Authorization : `Bearer ${adminToken}`}}
                )
                return res.data;
            }catch(error) {
                return rejectWithValue(
                error.response?.data?.message || "Add Data failed"
                )
            }
        }
    )

    export const editData = createAsyncThunk (
        'admin/editData',
        async(data, {getState, rejectWithValue}) => {
            try{
                   await new Promise(resolve => setTimeout(resolve, 500));
                const {adminToken} = getState().adminAuth
                const res = await axios.put('http://localhost:3001/admin/editData', data,
                    {headers : {Authorization : `Bearer ${adminToken}`}}
                )
                return res.data;
            }catch(error) {
                return rejectWithValue(
                    error.response?.data?.message || 'Edit Data Failed'
                )
            }
        }
    )

    export const deleteData = createAsyncThunk(
        'admin/deleteData',
        async(data, {getState , rejectWithValue}) => {
            try{
                await new Promise(resolve => setTimeout(resolve , 500))
                const {adminToken} = getState().adminAuth;
                        const res = await axios.delete(
                'http://localhost:3001/admin/deleteData',
                {
                    data,
                    headers: { Authorization: `Bearer ${adminToken}` }
                }
                );
                return res.data;
            }catch(error) {
                return rejectWithValue(
                    error.response?.data?.message || 'Delete Data Failed'
                )
            }
        }
    )

    const dashboardSlice = createSlice({
        name : 'dashboardSlice',
        initialState : {
            dashboardData: [],
            fetchDataLoading : false,
            addDataLoading : false,
            editDataLoading : false, 
            deleteDataLoading : false,
            error : null
        },
        reducers : {},
        extraReducers : (builder) => {
            builder 
            /*fetch */
            .addCase(fetchData.pending, (state) => {
                state.fetchDataLoading = true;
            })
            .addCase(fetchData.fulfilled , (state, action) => {
                state.dashboardData = action.payload;  // from db data 
                state.fetchDataLoading = false;
            })
            .addCase(fetchData.rejected, (state, action) => {
                state.error = action.payload;
            })

            /* add */
            .addCase(addData.pending , (state) => {
                state.addDataLoading = true;
            })
            .addCase(addData.fulfilled , (state ,action) => {
                state.addDataLoading = false;
                state.dashboardData.push(action.payload)
            })
            .addCase(addData.rejected, (state, action) => {
                state.error = action.payload;
                 state.addDataLoading = false;
            })

            /* edit */
            .addCase(editData.pending , (state) => {
                state.editDataLoading = true;
            })
            .addCase(editData.fulfilled , (state, action) => {
                state.editDataLoading = false;
                const index = state.dashboardData.findIndex(item => item._id === action.payload._id)
                state.dashboardData[index] = action.payload;
            })
            .addCase(editData.rejected , (state, action) => {
                state.error = action.payload;
                state.editDataLoading = false;
            })

            /*delete */
            .addCase(deleteData.pending , (state) => {
                state.deleteDataLoading = true;
            })
            .addCase(deleteData.fulfilled,(state, action) => {
                state.deleteDataLoading = false;

                state.dashboardData = state.dashboardData.filter(
                    item => item._id !== action.payload.data._id  // from backend return msg + data
                );
                })
            .addCase(deleteData.rejected, (state, action) => {
                state.error = action.payload;
                state.deleteDataLoading = false;
            })
        }
    })


    export const {dashboardData , error} = dashboardSlice.actions
    export default dashboardSlice.reducer;
