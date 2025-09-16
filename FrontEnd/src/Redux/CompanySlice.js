import { createSlice } from "@reduxjs/toolkit";

const CompanySlice =createSlice({
    name:"company",
    initialState:{
        singleCompany:null,
        AllCompany:[],//agar null use karenge to hame && use krni padegi during map
        searchCompanybyText:"",
    },
    reducers:{
        setSingleCompany:((state,action)=>{
            state.singleCompany =action.payload
        }),
        setAllCompany :((state,action)=>{
            state.AllCompany =action.payload
        }),
        setSearchCompanybyText:((state,action)=>{
            state.searchCompanybyText =action.payload
        })
    }
})
//now export both slice and reduecres as well
export const {setSingleCompany,setAllCompany,setSearchCompanybyText} =CompanySlice.actions
export default CompanySlice.reducer;