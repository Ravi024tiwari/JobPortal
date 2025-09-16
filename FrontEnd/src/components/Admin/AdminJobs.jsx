import React, { useEffect, useState } from "react";
import Navbar from "../Shared/Navbar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useNavigate } from "react-router-dom";
import { setJobSearchByText } from "@/Redux/JobSlice";
import { useDispatch } from "react-redux";
import useGetAllJobsOfAdmin from "@/hooks/useGetAllAdminJobs.js";
import AdminJobsTable from "./AdminJobsTable";

const AdminJobs = () => {
    //when its click on NEW COMPANY BTN THEN THE USER CREATE A NEW COMPANY
    useGetAllJobsOfAdmin()//
    const navigate =useNavigate()//here we navigate that create companyPage
    const  dispatch = useDispatch()
    const registerJob =()=>{//Here we will register that comapany with the company name
        navigate("/admin/jobs/create")//
    }
    const [searchJob,setSearchJob] =useState("")
    
    useEffect(()=>{//jaise hi kuch change hoga input me turant call
         dispatch(setJobSearchByText(searchJob))//jo bhi input change hoga vo redux me store ho jaega
    },[searchJob])//agar hum input me koi bhi change krte hai to uss ko hum dispath kar denge
    
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10">
        <div className="flex items-center justify-between my-5">
          <Input
           className="w-fit"
           placeholder="Filter by name & role.." 
           onChange ={(e)=>setSearchJob(e.target.value)}//here we make the onChange event handler
           value={searchJob}
           />
          <Button className="bg-black text-white cursor-pointer"
           onClick={registerJob}>
            Post New Jobs
          </Button>
        </div>
        <AdminJobsTable />
      </div>
    </div>
  );
};

export default AdminJobs;
