import React, { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader,DialogOverlay,DialogTitle } from '../ui/dialog'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Loader2 } from 'lucide-react'
import FormData from 'form-data'
import axios from 'axios'
import { setloading } from '@/Redux/AuthSlice'
import { useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import { USER_API_ENDPONT } from '@/utils/constants.JS'
import { toast } from 'sonner'
import { setUser } from '@/Redux/AuthSlice.js'

const UpdateProfiledialog = ({open,setOpen}) => {
    const {user} =useSelector(store=>store.auth)//here we get that update profile data
    const navigate =useNavigate()
    const  dispatch = useDispatch()
   const [loading,setLoading] =useState(false)//when we get the Response from the BackEnd we update the profile
   //of the loading state of Button
   const [data,setData] =useState({//Fill the Initial State of the User that we have to update it..
     fullName:user?.fullName,
     phoneNumber:user?.phoneNumber,
     email:user?.email,
     bio:user?.profile?.bio,
     skills:user?.profile?.skills||[],//here we have to learn how we get the skills//set the initial state
     file:user?.profile?.resume
   })
   const changeHandler=(e)=>{
    setData({...data,[e.target.name]:e.target.value})//its for the file handling to set their files
   }
   const fileChangeHandler=(e)=>{
    const selectedFile = e.target.files?.[0] || null;//here we update that target file which we select that
     setData({...data,"file":selectedFile})//HERE WE UPDATE ONLY FILE IN DATA OBJECT
   }

   //HERE WE SUBMIT THE FORM DATA FROM FRONT-END TO BACK-END
  const updateHandler =async(e)=>{
     e.preventDefault();
     console.log(e);
     console.log("The input data:",data)
     //now we make the use of Formdata to send the form-data a 
     const formdata =new FormData()//here we push the data
     formdata.append("fullName", data.fullName)
     formdata.append("email", data.email)
     formdata.append("phoneNumber", data.phoneNumber)
     formdata.append("bio", data.bio)
    formdata.append("skills", data.skills)
    //formdata.append("skills", JSON.stringify(data.skills));
     if(data.file){//AGAR FILE UPLOAD HO CHUKI HAI PROPERLY IN INPUT FILED
        formdata.append("file", data.file)
     }
     //here we pass this form data to update the file on the api call
     try {
        const res =await axios.put(`${USER_API_ENDPONT}/profile/update`,formdata,{
            headers:{
                'Content-Type':"multipart/form-data"
            },
            withCredentials:true
        })
        if(res.data.success){
            console.log("Congratulation successfully update the profile",res)//here we get the updated profile data
             setloading(true);//here we update the loading state of rendering of button icons
             dispatch(setUser(res?.data?.user));//here we dispatch the new updated user into Redux
             console.log("The response data:",res)
             toast.success(res.data.message)//here we make the sonner of toast data
            navigate('/')

        }
     } catch (error) {
       // toast.error(error.response.data.message)//response 
        console.log(error)
     }
     setOpen(false)

  }
  return (
    <div>
        <Dialog open={open} className=''>
            <DialogOverlay className="fixed inset-0 bg-white/200 backdrop-blur-sm " />
            {/**OnInteractOutside setOpen(false) close the dialog box */}
            <DialogContent className="text-white sm:w-[425px]" onInteractOutside={()=>setOpen(false)}>
                <DialogHeader>
                    <DialogTitle >Update Profile</DialogTitle>
                </DialogHeader>
                <form onSubmit={updateHandler} className=''>
                    <div className='grid gap-4 py-4'>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input 
                         id="name"
                         name="fullName"
                         className="col-span-3"
                         type="text"
                         placeholder="Edit your name"
                         onChange={changeHandler}
                         value={data.fullName}
                        />
                        </div>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input 
                         id="email"
                         name="email"
                         className="col-span-3"
                         type="email"
                         placeholder="Edit Email"
                         onChange={changeHandler}
                         value={data.email}//jo bhi values data field ke andar hogi to ye aa jaegi
                        />
                        </div>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="number" className="text-right">Number</Label>
                        <Input 
                         id="number"
                         name="phoneNumber"
                         className="col-span-3"
                         type="Number"
                         placeholder="Enter new Number"
                         onChange={changeHandler}
                         value={data.phoneNumber}
                        />
                        </div>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="bio" className="text-right">Bio</Label>
                        <Input 
                         id="bio"
                         name="bio"
                         className="col-span-3"
                         type="text"
                         placeholder="Edit Bio"
                         onChange={changeHandler}
                         value={data.bio}
                        />
                        </div>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="skills" className="text-right">Skills</Label>
                        <Input 
                         id="skills"
                         name="skills"
                         className="col-span-3"
                         placeholder="Add new Skills"
                         onChange={changeHandler}
                         value={data.skills}
                        />
                        </div>
                        <div className='flex  items-center gap-4 '>
                        <Label htmlFor="resume" className="text-right">Resume</Label>
                        <Input 
                         id="resume"
                         name="file"
                         className="col-span-3"
                         type="file"
                         accept="application/pdf"
                         onChange={fileChangeHandler}
                        />
                        </div>
                    </div>
                    <DialogFooter>
                        {
                loading ?<Button className="w-full my-4"><Loader2 className='mr-2 h-4 w-4 animate-spin'/>Please Wait</Button>:(<Button type='submit' className='w-full my-4 cursor-pointer'>Update</Button>)
                        }
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default UpdateProfiledialog