import React, { useState } from 'react'
import Navbar from '../Shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constants.js'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/Redux/CompanySlice.js'

const CompanyCreate = () => {
    const  dispatch = useDispatch()
    const [companyName,setCompanyName] =useState("")//yhi set ho jaaega value me
    const navigate =useNavigate()
    const CancelEvent =()=>{
        navigate("/admin/companies")//can the event to create that
    }
    const ChangeCompanyHandler= (e)=>{
        setCompanyName(e.target.value)//here we change their name
    }
    const registerNewCompany =async()=>{
        try {//Here we register New company as well
            const res =await axios.post(`${COMPANY_API_END_POINT}/register`,{companyName},{
                headers:{
                    "Content-Type":"application/json",
                },
                withCredentials:true//jab kuch post kr rhe ho backEnd me
            });
            if(res?.data?.success){
                console.log("Single company response",res)
                dispatch(setSingleCompany(res.data.company))
                toast.success(res.data.message)//after this send to navigate route
                const companyId =res?.data?.company?._id;//jaise hi company register hui turant hamne usko 
                navigate(`/admin/companies/${companyId}`)//we send their id with this
                //jaise hi company register usi then
            }
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div>
        <Navbar/>
        <div className='max-w-4xl mx-auto'>
            <div  className='my-10'>
            <h1>Your Company Name</h1>
            <p className='text-gray-500'>What would you like to give your company Name and u can change this later</p>
            </div>
       <Label >Company Name</Label>
       <Input 
        type="text"
        className="my-2"
        placeholder="JobHunt...@google.com"
        name="companyName"
        onChange={ChangeCompanyHandler}
        value={companyName}
       />
       <div className='flex items-center gap-2 my-10'>
        <Button onClick ={CancelEvent} variant="outline" className="cursor-pointer">Cancel</Button>
        <Button className="bg-black text-white cursor-pointer"  onClick={registerNewCompany}>Continue</Button>
       </div>
        </div>
    </div>
  )
}

export default CompanyCreate