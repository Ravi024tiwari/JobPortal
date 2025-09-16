import axios from 'axios'
import React, { useEffect } from 'react'
import { JOB_API_ENDPOINT } from '@/utils/constants.js'
import { useDispatch, useSelector } from 'react-redux'
import { setAllJobs } from '../Redux/JobSlice.js'

const useSetAllJobs = () => {//here we get all the jobs from the backEnd
    const dispatch =useDispatch()
    const {searchQuery} =useSelector((store)=>store.Job)
  return (
    useEffect(()=>{//when we change the link then this will run
      const fetchAllJobs =async()=>{
        try {
            const getJob =await axios.get(`${JOB_API_ENDPOINT}/getAllJobs?keyword=${searchQuery}`,{//ab ye regex ke hissab se hame jobs dega from backend
                withCredentials:true
            });//here we call Out the getJobs 
            if(getJob.data.success){
                //Now we dispatch all the jobs into the Redux Toolkit
                console.log("The getting jobs from the BackEnd:",getJob?.jobs)
                dispatch(setAllJobs(getJob.data.jobs));//here we dispatch all the jobs into Redux
            }//here its dispatch the job object
        } catch (error) {
            console.log(error)
        }
      }
      //Here call the function
      fetchAllJobs();//outside that Function we call its 
    },[dispatch])
  )
}

export default useSetAllJobs