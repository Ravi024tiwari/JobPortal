import React, { useEffect } from 'react'
import Navbar from '../Shared/Navbar'
import AdminJobsTable from './AdminJobsTable'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios'
import { APPLICATION_API_ENDPOINT } from '@/utils/constants'
import { useParams } from 'react-router-dom'
import { setAllApplicants } from '@/Redux/ApplicationSlice.js'
import { useDispatch, useSelector } from 'react-redux'

const Applicants = () => {
  const params =useParams();
  const jobId =params.id;//here we get that jobId
  const  dispatch = useDispatch()
  const {applicants} =useSelector((store)=>store.application)
 useEffect(()=>{
const  fetchData  =async()=>{
  try {
    const res =await axios.get(`${APPLICATION_API_ENDPOINT}/${jobId}/applicants`,{withCredentials:true})//here we get that 
      if(res.data.success){
         dispatch(setAllApplicants(res?.data?.job))
    }
  } catch (error) {
    console.log(error)
  }
}
fetchData();//here make this effect
 },[jobId])

return (
    <div>
        <Navbar />
        <div className='max-w-7xl mx-auto '>
            <h1 className='font-bold text-bold my-5'>Applicants {applicants?.application.length}</h1>

            < ApplicantsTable/>
        </div>
    </div>
  )
}

export default Applicants