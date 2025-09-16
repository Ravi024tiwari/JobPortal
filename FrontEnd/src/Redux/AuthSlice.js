import { createSlice } from "@reduxjs/toolkit";

const AuthSlice =createSlice({
    name:"auth",
    initialState:{
        loading:false,//its set the loading data of the user
        user:false
    },
    reducers:{
        setloading:(state,action)=>{
            state.authUser =action.payload
        },
        setUser:((state,action)=>{
            state.user=action.payload//here we set The authUser data that user is loggedIn or not
        })
    }
})
export const {setloading,setUser} =AuthSlice.actions

export default AuthSlice.reducer;
