import React, { useState } from "react";
import Navbar from "../Shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_ENDPOINT } from "@/utils/constants";
import { toast } from "sonner";
import { setloading } from "@/Redux/AuthSlice";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const companyArray = [];
//agar hamare pass Registered Companies hongi tabhi hum job post karenge..
const PostJob = () => {
  const [input, setInput] = useState({
    //This is the requirments of that job
    title: "",
    description: "",
    requirments: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position:"",
    companyId: "",//hum ye companyId select se lenge
  });
  const navigate =useNavigate()
  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const handleSelectCompany =(value)=>{
     const selectedCompany =AllCompany.find((company)=>company?.name?.toLowerCase()===value)//hamne vo company hi find kar li jiss name ki value search kiye hai
     setInput({...input,companyId:selectedCompany?._id})//hamne ye bhi sikh liya
  }
  const { AllCompany } = useSelector((store) => store.company);

  const [loading,setLoading] =useState(false)
  //Ye saare Logged In user companies aa gyi
   const FormSubmithandler =async(e)=>{
      e.preventDefault();//hame ek
      console.log(input) //jab hum bhejte hai to destruct kar dete hai
      try {
          setLoading(true)//jaise hi call lagega turnat loading true
        const res =await axios.post(`${JOB_API_ENDPOINT}/post`,input,{
          headers:{
            "Content-Type":"application/json"
          },
          withCredentials:true
        })
        if(res?.data?.success){//Nayi job create ho chuki hai
          toast.success(res.data.message);
          navigate("/admin/jobs")//jha hamare saare jobs hai
        }
      } catch (error) {
        console.log(error)
        toast.error(error.response.data.message)
      }
      finally{
        setLoading(false)
      }
   }
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center w-screen my-5">
        <form onSubmit={FormSubmithandler} className="p-8 max-w-4xl border border-gray-200 shadow-2xl rounded-md">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Title</Label>
              <Input
                type="text"
                name="title"
                placeholder="Title"
                onChange={changeHandler}
                value={input?.title}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Input
                type="text"
                name="description"
                placeholder="description"
                onChange={changeHandler}
                value={input?.description}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Requirements</Label>
              <Input
                type="text"
                name="requirments"
                placeholder="requirments"
                onChange={changeHandler}
                value={input?.requirments}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Salary</Label>
              <Input
                type="number"
                name="salary"
                placeholder="salary"
                onChange={changeHandler}
                value={input?.salary}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                type="text"
                name="location"
                placeholder="Address"
                onChange={changeHandler}
                value={input?.location}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>JobType</Label>
              <Input
                type="text"
                name="jobType"
                placeholder="jobType"
                onChange={changeHandler}
                value={input?.jobType}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Experience</Label>
              <Input
                type="number"
                name="experience"
                placeholder="experience"
                onChange={changeHandler}
                value={input?.experience}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Position</Label>
              <Input
                type="number"
                name="position"
                placeholder="position"
                onChange={changeHandler}
                value={input?.position}
                className="focus-visible:ring-offset-8 focus-visible:ring-0 my-1"
              />
            </div>
            {AllCompany.length > 0 && (
              <Select onValueChange={handleSelectCompany}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a Company" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Company</SelectLabel>
                   {
                    AllCompany.map((company)=>(
                      <SelectItem value={company?.name.toLowerCase()} key={company?._id}>{company?.name}</SelectItem>
                    ))
                   }
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>
         {
          loading ?<Button className="w-full my-4 bg-blue-500"><Loader2 className="mr-2 h-4 w-4 animate-spin "/>Please Wait</Button>:( <Button
            className="w-full mt-8 cursor-pointer hover:bg-blue-400"
            type="submit"
          >
            Post New Job
          </Button>)
         }
          {AllCompany.length === 0 ? (
            <p className="text-red-600 font-bold text-sm mt-2 text-center">
              *Please register Company before posting Job
            </p>
          ) : (
            <></>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;
