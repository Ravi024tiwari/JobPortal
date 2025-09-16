import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import useGetAllJobsOfAdmin from "@/hooks/useGetAllAdminJobs";

const AdminJobsTable = () => {
  const navigate =useNavigate()
  //call that Custom HOOk here so its dispatch their dataa
  //useGetAllComapanyByLoggedInRecruter(); //Here bss hame call drna hai
  useGetAllJobsOfAdmin()//yha par bhi call kar diya
  const {searchJobByText} =useSelector((store)=>store.Job)//Here  we do searhing the job by in input text
  const {allAdminJobs} =useSelector((store)=>store.Job)
  const [filterJob,setFiterJob] =useState(allAdminJobs);///pahle saare companies ko dall diay
 //
  useEffect(()=>{
   const FilteredJob =allAdminJobs.length>0 && allAdminJobs.filter((job)=>{
      if(!searchJobByText){//agar kuch search hi nhi kiya hai
        return true
      };
      return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||job?.company?.name?.toLowerCase()?.includes(searchJobByText.toLowerCase())
   })//iske baad hame kuch na kuch to return me milega hi
   setFiterJob(FilteredJob);//isko setup kar denge iske baad filtered Job ko state me daal do
  },[allAdminJobs,searchJobByText])//its depends on this
  //uss context par depend karega ki usko kab render karna hai


  return (
    <div>
      <Table>
        <TableCaption>A list of your recent posted Jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filterJob.length <= 0 ? (
            <span>You havn't Registered any company yet</span>
          ) : (
            filterJob.map((job) => (
              <TableRow key={job?._id} className="my-3">
                <TableCell className="font-bold">{job?.company?.name}</TableCell>
                <TableCell className="font-bold">{job?.title}</TableCell>
                <TableCell className="font-semibold">
                  {job?.updatedAt.split("T")[0]}
                </TableCell>
                <TableCell className="text-right font-bold cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal className="cursor-pointer" />
                    </PopoverTrigger>
                    <PopoverContent className="w-25 h-19 border-0 bg-red p-2 backdrop-blur-xl shadow-lg">
                      <div className="flex gap-2 items-center cursor-pointer w-fit " onClick={(e)=>navigate(`/admin/companies/${job?._id}`)}>
                        <Edit2 className="w-4 h-3  " />
                        <span className="ml-3">Edit</span>
                      </div>
                      <div className="flex items-center w-fit gap-2 cursor-pointer mt-2" onClick={()=>navigate(`/admin/jobs/${job?._id}/applicants`)}>
                        <Eye className="w-3 h-3"/>
                        <span>applicant</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
