import {configureStore} from '@reduxjs/toolkit'
import authSlice from './authpage'
const store=configureStore({
    reducer:{
        auth:authSlice,

    }
})
export default store;