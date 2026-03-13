import { configureStore} from "@reduxjs/toolkit";
import adminAuthReducer from "./adminSlice";
import dashboardReducer from './adminFetchData'
import userReducer from './userSlice'


export const store = configureStore({
    reducer : {
        adminAuth: adminAuthReducer,
       dashboardAuth : dashboardReducer,
       userRegister : userReducer,
       
    }
})


