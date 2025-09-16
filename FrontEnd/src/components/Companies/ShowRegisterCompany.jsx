import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../Shared/Navbar';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import FormData from 'form-data';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constants';
import { toast } from 'sonner';
import { setloading } from '@/Redux/AuthSlice';
import useGetCompanyById from '@/hooks/useGetCompanyId';

const ShowRegisterCompany = () => {
    //Here it show all the Info about that RegisterCompany by the User
    const navigate =useNavigate()
    //const {id} =useParams();//here we take take RegisteredCompanyId
    //After that we fetch all the data from the Redux of that Registered Company
    const params =useParams()
    const companyId =params?.id//yha se id mil gyi
    useGetCompanyById(companyId);//yha par company ko id bhej diya comapny ka
    //then vo dispatch kiya hoga and uske baad selector ka kaam hoga
    const {singleCompany} =useSelector((store)=>store.company)

    //Aur one more important point hum yha se companyId bhi le lenge and then update kar denge
    //we will show all the credentials about that company and 
    //we will also make the edit options button as well to edit the companyInfo
    const [input,setInput] =useState({
      name:"",
      description:"",
      website:"",
      location:"",
      file:null
    })
    const [loading,setLoading] =useState(false)//to update the loading part
    const changeInputHandler =(e)=>{
      setInput({...input,[e.target.name]:e.target.value})
    }
    //Here we Handle the File Event..
    const changeFileHandler =(e)=>{
      setInput({...input,file:e.target.files?.[0]})
    }

    //Here we update that company details
    const updateCompany =async(e)=>{
      e.preventDefault();//Here we show on the default Event
      //Here we have form-data so we have to use that to send from FrontEnd to backend
      console.log("Company Update output:",input)
      //Now abb use kro Useform
      const dataForm =new FormData();//here we get that fromData
      dataForm.append("name", input.name)
      dataForm.append("description", input.description)
      dataForm.append("website", input.website)
      dataForm.append("location", input.location)
      if(input.file){
          dataForm.append("file", input.file)
      }
      //after appending it make the axios call
      try {
        setloading(true)
         const res =await axios.put(`${COMPANY_API_END_POINT}/update/${companyId}`,dataForm,{
          headers:{
            'Content-Type':"multipart/form-data"
          },
          withCredentials:true
         });//now we will send that data to BackEnd
         if(res?.data?.success){
           toast.success(res?.data?.message);//Here we toast that data
           navigate("/admin/companies")
         }
      } catch (error) {
        console.log(error)
        toast.error(error?.response?.data?.message)
      }
      finally{
        setloading(false)
      }
    }

    useEffect(()=>{//yha par vo single company ki value aa rhi hai
     setInput({
       name:singleCompany?.name ||"",
      description:singleCompany?.description||"",
      website:singleCompany?.website ||"",
      location:singleCompany?.location||"",
      file:singleCompany?.file||null
     })
    },[singleCompany,companyId])//chahe jo change ho

  return (//whi krna hai ki jab form khule to Uss company ka data filled hona chahiye
    <div>
        <Navbar/>
        <div className='max-w-xl mx-auto my-10'>
            <form onSubmit={updateCompany}>
              <div className='flex items-center gap-5 p-8'>
              <Button variant="outline" onClick ={(e)=>navigate("/admin/companies")} className="flex items-center gap-3 border-0 text-gray-500 font-semibold cursor-pointer hover:bg-black"><ArrowLeft  /><span>Back</span></Button>
              <h1 className='font-bold text-xl'>Company SetUp</h1>
              </div>
              <div className='grid grid-cols-2 gap-2'>
               <div className='' >
              <Label>Company Name</Label>
              <Input
               type="text"
               name="name"
               value={input.name}
               onChange={changeInputHandler}
              />
                </div>
                <div className=''>
              <Label>Description</Label>
              <Input
               type="text"
               name="description"
               value={input.description}
               onChange={changeInputHandler}
              />
                </div>
                <div className='' >
              <Label className="mr-8">Website</Label>
              <Input
               type="text"
               name="website"
               value={input.website}
               onChange={changeInputHandler}
              />
                </div>
              <div className='' >
              <Label>Location</Label>
              <Input
               type="text"
               name="location"
               value={input.location}
               onChange={changeInputHandler}
              />
                </div>
                 <div className='' >
              <Label>Logo</Label>
              <Input
               type="file"
               name="file"
               accept="image/*"//Har Type ki image handle karenge
               onChange={changeFileHandler}
              />
                </div>
              </div>
                {
                loading ?<Button className='w-full mt-10'><Loader2 className='mr-2 h-4 w-4 animate-spin'></Loader2>Please wait</Button>:<Button type="submit" className="bg-black text-white cursor-pointer w-full mt-10">Update</Button>
                }
            </form>
        </div>
    </div>
  )
}

export default ShowRegisterCompany