import useGetCompanyById from "./useGetCompanyId"
import axios from "axios"
import { useEffect } from "react"
import { setAllCompany } from "@/Redux/CompanySlice.js"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { COMPANY_API_END_POINT } from "@/utils/constants.js"

const useGetAllComapanyByLoggedInRecruter =()=>{//ye koi component nhi hai  bs ye backEnd me kaam kr rha hai
 const dispatch =useDispatch();//here we dispatch that all company data
//const navigate =useNavigate()
    useEffect(()=>{
    const fetchAllCompany =async()=>{
         try {
             const res =await axios.get(`${COMPANY_API_END_POINT}/getCompany`,{withCredentials:true})
             console.log("The all company data :",res?.data?.companies);
             if(res.data.success){
                 dispatch(setAllCompany(res?.data?.companies))//Here we succeffully get that comapny
                // navigate("/admin/companies")//Here at this route me map from the Redux
             }
         } catch (error) {
            console.log(error)
         }
    }
    fetchAllCompany();//Here we call them to get All data from the BackEnd
    },[dispatch,])
}

export default useGetAllComapanyByLoggedInRecruter;//Here we export that