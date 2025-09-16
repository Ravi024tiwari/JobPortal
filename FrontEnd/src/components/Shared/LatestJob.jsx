import React from 'react'
import LatestJobCard from './LatestJobCard.jsx'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const LatestJob = () => {//useSetjobs {Hooks } ko set krne ke baad fetch all jobs
  const {allJobs} =useSelector(store=>store.Job)//Here we get jobs from the Database
  const navigate =useNavigate()

  console.log("All the Created Jobs:",allJobs);//Here we get all jobs
//  const job =[1,2,3,4,5,6]
  //And then show it now the FrontEnd
    //Here we fetch these job and then show on 
  return (
    <div className='max-w-7xl mx-auto my-20'>
        <h1 className='text-4xl font-bold'><span className='text-[#6A3862]'>Latest & top </span>Job Openings</h1>
         <div className="grid grid-cols-3 my-5 gap-4">
        {
          allJobs.length>0 &&  allJobs?.slice(0,6).map((job)=>(//agar length zero se badi hai tabhi vo show karenge
            <LatestJobCard key={job?._id} item ={job} onClick ={()=>navigate(`/job/descriptions/${job._id}`)}/>
            ))//Here we pass the item as well as a Props
        }
         </div>
        
    </div>
  )
}

export default LatestJob