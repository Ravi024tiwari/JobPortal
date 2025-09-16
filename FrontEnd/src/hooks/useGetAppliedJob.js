import { APPLICATION_API_ENDPOINT } from "@/utils/constants";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllAdminJobs, setAllAppliedJobs } from "@/Redux/JobSlice.js";

const useGetAppliedJobs =()=>{
    const  dispatch = useDispatch()
    
    useEffect(()=>{
   const fetchAppliedJob =async()=>{
    try {
        const res =await axios.get(`${APPLICATION_API_ENDPOINT}/getAllJob`,{withCredentials:true})//here we get that applied jobs

        if(res.data.success){
            //here we do the dispatch the logged In applicants applied jobs in redux..
          //  console.log("Logged IN applicants applied jobs:",res.data.application)
             dispatch(setAllAppliedJobs(res.data.application))//then backend me saare jobs ko dispatch kar diya
        }
    } catch (error) {
        console.log(error)
    }
   }
   fetchAppliedJob();//here we call hen
    },[])
}
export default useGetAppliedJobs;//when its call its fetch the data