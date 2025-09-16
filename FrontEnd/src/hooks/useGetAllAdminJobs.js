import useGetCompanyById from "./useGetCompanyId"
import axios from "axios"
import { useEffect } from "react"
import { setAllAdminJobs } from "@/Redux/JobSlice.js"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { JOB_API_ENDPOINT } from "@/utils/constants.js"

const useGetAllJobsOfAdmin =()=>{//ye koi component nhi hai  bs ye backEnd me kaam kr rha hai
 const dispatch =useDispatch();//here we dispatch that all company data
//const navigate =useNavigate()
    useEffect(()=>{
    const fetchAllJobs =async()=>{
         try {
             const res =await axios.get(`${JOB_API_ENDPOINT}/getAdminJob`,{withCredentials:true})
             console.log("The all jobs data :",res?.data?.jobs);
             if(res.data.success){
                 dispatch(setAllAdminJobs(res?.data?.jobs))//Here we succeffully get that comapny
                // navigate("/admin/companies")//Here at this route me map from the Redux
             }
         } catch (error) {
            console.log(error)
         }
    }
    fetchAllJobs();//Here we call them to get All data from the BackEnd
    },[])
}

export default useGetAllJobsOfAdmin;//Here we export that