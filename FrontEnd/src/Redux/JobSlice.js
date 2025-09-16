import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const JobSlice =createSlice({
    name:"Job",
    initialState:{
        allJobs:{},//here we have all jobs of array
        singleJob :null,
        allAdminJobs:[],
        searchJobByText:"",
        allAppliedJobs:[],//logged In user ki saari applid jobs yha par mil jaaegi..
        searchQuery:""
    },
    reducers:{
        setAllJobs:((state,action)=>{
            state.allJobs =action.payload//Here we set all the jobs from the backEnd to this redux
        }),
        setSingleJob:((state,action)=>{
            state.singleJob =action.payload
        }),
        setAllAdminJobs:((state,action)=>{
            state.allAdminJobs =action.payload
        }),
        setJobSearchByText:((state,action)=>{
            state.searchJobByText =action.payload
        }),
        setAllAppliedJobs:((state,action)=>{
            state.allAppliedJobs =action.payload
        }),
        setSearchQuery:((state,action)=>{
            state.searchQuery =action.payload
        })
    }
})
export const {setAllJobs,setSingleJob,setAllAdminJobs,setJobSearchByText,setAllAppliedJobs,setSearchQuery} =JobSlice.actions;//here we export the actions
export default JobSlice.reducer//here we export the default jobSlice itself