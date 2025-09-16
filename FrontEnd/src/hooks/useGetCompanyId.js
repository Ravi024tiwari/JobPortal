//here we fetch single companyById and then dispatch them into Selector
import { setSingleCompany } from "@/Redux/CompanySlice";
import { COMPANY_API_END_POINT } from "@/utils/constants";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetCompanyById =(companyId)=>{//Here we pass the company Id
    const dispatch =useDispatch()
    useEffect(()=>{
 const fetchSingleCompany =async ()=>{
    try {
        const res =await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`,{
            withCredentials:true
        })//Here we fetch the data from Backend
        if(res.data.success){
            //hmm abb singleCompany ko dispatch kar 
            dispatch(setSingleCompany(res.data.company))
        }
    } catch (error) {
        console.log(error)
    }
 }
 fetchSingleCompany()//here we fetch them
    },[companyId,dispatch,])
}

export default useGetCompanyById;