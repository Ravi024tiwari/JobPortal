import React, { useEffect, useState } from "react";
import Navbar from "../Shared/Navbar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import CompaniesTable from "./CompaniesTable.jsx";
import { useNavigate } from "react-router-dom";
import { setSearchCompanybyText } from "@/Redux/CompanySlice.js";
import { useDispatch } from "react-redux";
const Companies = () => {
    //when its click on NEW COMPANY BTN THEN THE USER CREATE A NEW COMPANY
    const navigate =useNavigate()//here we navigate that create companyPage
    const  dispatch = useDispatch()
    const registerCompany =(e)=>{//Here we will register that comapany with the company name
        navigate("/admin/companies/create")
    }
    const [searchCompany,setSearchCompany] =useState("")
    
    useEffect(()=>{
         dispatch(setSearchCompanybyText(searchCompany))//jo bhi input change hoga vo redux me store ho jaega
    },[searchCompany])//agar hum input me koi bhi change krte hai to uss ko hum dispath kar denge
    
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto my-15">
        <div className="flex items-center justify-between my-5">
          <Input
           className="w-fit"
           placeholder="Filter by name" 
           onChange ={(e)=>setSearchCompany(e.target.value)}//here we make the onChange event handler
           value={searchCompany}
           />
          <Button className="bg-black text-white cursor-pointer"
           onClick={registerCompany}>
            New Company
          </Button>
        </div>
        <CompaniesTable />
      </div>
    </div>
  );
};

export default Companies;
