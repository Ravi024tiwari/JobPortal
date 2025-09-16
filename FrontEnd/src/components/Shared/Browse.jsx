import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "@/Redux/JobSlice.js";
import useSetAllJobs from "@/hooks/useSetAllJobs";

const Browse = () => {//Here we get all the jobs based on the regex..{Keywords..that we want to select}
  useSetAllJobs();//here we get that browse jobs from the keyword
  const {allJobs} =useSelector((store)=>store.Job); //here we have searched jobs in Browse//isme vo jobs aaengi jo queries se aayi hai
  const dispatch =useDispatch();
  useEffect(()=>{//jab page chod kar jaaoge to uss backend me cleanup kar dunga
   return  ()=>{
    dispatch(setSearchQuery(""));//during leaving of that page
   }
  })
  return (
    <div className="flex flex-col ">
      <Navbar />
      <div className="flex flex-col  max-w-7xl mx-auto mt-4">
        <h2 className="m-2 font-medium">Search Results: <span className="text-purple-800">{allJobs.length}</span></h2>
        <div className="jobBrowseCard grid grid-cols-3 gap-2 max-w-7xl mx-auto shadow-lg">
          {allJobs.map((job) => (
            <Job key={job._id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
