import { createSlice } from "@reduxjs/toolkit";

const ApplicationSlice =createSlice({
    name:"application",
    initialState:{
        applicants:[]//here we have all applicants for a given job applied
    },
    reducers:{
        setAllApplicants:((state,action)=>{
            state.applicants=action.payload
        })
    }
})

export const {setAllApplicants} =ApplicationSlice.actions
export default ApplicationSlice.reducer;//here we export that application slice