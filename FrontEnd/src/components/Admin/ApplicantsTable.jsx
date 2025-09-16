import React from "react";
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
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "@/utils/constants";
import { toast } from "sonner";

const shortListingstatus = ["accepted", "rejected"];//here we have to value only when i accept it or reject it..
const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const statusHandler =async(status,id)=>{//mai onclick par status bhejunga

    try {
      console.log(status,id)
      axios.defaults.withCredentials=true;
      const res =await axios.post(`${APPLICATION_API_ENDPOINT}/status/${id}/update`,{status},
        {
          withCredentials:true
        },
      )
        if(res.data.success){
          console.log(res.data)
          toast.success(res.data.message)
        }
      
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div>
      <Table>
        <TableCaption>A List of your recent applied users</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>FullName</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants?.application?.map((item) => (//jitne bhi application honge ho aa jaenge
            <TableRow key={item?._id}>
              <TableCell>{item?.applicant?.fullName}</TableCell>
              <TableCell>{item?.applicant?.email}</TableCell>
              <TableCell>{item?.applicant?.phoneNumber}</TableCell>
              <TableCell>{
                item?.applicant?.profile?.resume?<a className="text-blue-600 cursor-pointer" href="https" rel="noopener noreferrer">{item?.applicant?.profile?.resumeOriginalName}</a>:<span>NA</span>
                }</TableCell>
              <TableCell>{item?.applicant?.createdAt.split("T")[0]}</TableCell>
              <TableCell className="text-right ">
                <Popover className="cursor-pointer">
                  <PopoverTrigger>
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent className="w-25">
                    {shortListingstatus.map((status, index) => (
                      <div key={index} className="cursor-pointer flex flex-col items-center justify-center h-4 mt-1" onClick={()=>statusHandler(status,item._id)}>
                        <span className="text-blue-600 font-bold" >{status}</span>
                      </div>
                    ))}
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;
