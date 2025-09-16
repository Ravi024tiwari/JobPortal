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
import { Avatar } from "../ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import useGetAllComapanyByLoggedInRecruter from "@/hooks/useGetAllCompany.js";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const navigate =useNavigate()
  //call that Custom HOOk here so its dispatch their dataa
  useGetAllComapanyByLoggedInRecruter(); //Here bss hame call drna hai
  const { AllCompany,searchCompanybyText } = useSelector((store) => store.company); //Here we get data of all company
  const [filterCompany,setFilterCompany] =useState(AllCompany);///pahle saare companies ko dall diay
 //
  useEffect(()=>{
   const FilteredCompany =AllCompany.length>0 && AllCompany.filter((company)=>{
      if(!searchCompanybyText){//agar kuch search hi nhi kiya hai
        return true
      };
      return company?.name?.toLowerCase().includes(searchCompanybyText.toLowerCase())
   })//iske baad hame kuch na kuch to return me milega hi
   setFilterCompany(FilteredCompany);//isko setup kar denge
  },[AllCompany,searchCompanybyText])


  return (
    <div>
      <Table>
        <TableCaption>A list of your recent registered Companies</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Logo</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {AllCompany.length <= 0 ? (
            <span>You havn't Registered any company yet</span>
          ) : (
            filterCompany.map((company) => (
              <TableRow key={company?._id} className="my-3">
                <TableCell>
                  <Avatar>
                    <AvatarImage
                      className="h-12 w-12 bg-cover"
                      src={company?.logo}
                    />
                  </Avatar>
                </TableCell>
                <TableCell className="font-bold">{company?.name}</TableCell>
                <TableCell className="font-semibold">
                  {company?.updatedAt.split("T")[0]}
                </TableCell>
                <TableCell className="text-right font-bold cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal className="cursor-pointer" />
                    </PopoverTrigger>
                    <PopoverContent className="w-25 border-0">
                      <div className="flex gap-2 items-center cursor-pointer w-fit" onClick={(e)=>navigate(`/admin/companies/${company?._id}`)}>
                        <Edit2 className="w-4  " />
                        <span className="ml-3">Edit</span>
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

export default CompaniesTable;
