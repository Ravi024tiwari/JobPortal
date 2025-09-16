import React, { useState } from 'react'
import Navbar from './Navbar.jsx'
import { Label } from '../ui/label.jsx'
import { Input } from '../ui/input.jsx'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group.jsx'
import { Button } from '../ui/button.jsx'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_ENDPONT } from '@/utils/constants.js'
import { toast } from 'sonner'
import { useSelector ,useDispatch} from 'react-redux'
import { setloading } from '@/Redux/AuthSlice.js'
import { Loader2 } from 'lucide-react'
import { setUser } from '@/Redux/AuthSlice.js'//here we dispatch the AuthUser data when the User get LoggedIn
function Login() {
    const [input,setInput] =useState({
        email:"",
        password :"",
        role:"",
        
    })
    const navigate =useNavigate()
    const {loading,user} =useSelector(store=>store.auth)//jo bhi data store se Destruct krni hoti hai mai vo yha se kar sakta hu
   const dispatch = useDispatch()

      // its for input change Value
    const changeEventHandler =(e)=>{
        setInput({...input,[e.target.name]:e.target.value}) //here we change the all values 
    }

  const onSubmitHandler =async(e)=>{
      e.preventDefault()
      console.log("Login input data",input)
      try {
        dispatch(setloading(true))
        const res =await axios.post(`${USER_API_ENDPONT}/login`,input,{
          headers:{
            "Content-Type":"application/json",
          },
          withCredentials:true
        })
        if(res){
          toast.success(res.data.message)
          dispatch(setUser(res.data.user))//Here we set the logged inUser data in Redux
          navigate("/")//after this we will send it onto Home Page..
        
        }
      } catch (error) {
        console.log(error)
      }finally{
        dispatch(setloading(false))
      }

  }
  return (
    
    <div>
      <Navbar />
      <div className='flex items-center justify-center max-w-6xl mx-auto'>
        <form onSubmit={onSubmitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
            <h1 className='font-bold text-xl mb-5 text-center'>Login</h1>
            
            <div className='m-3'>
              <Label htmlFor="email">Email</Label>
              <Input 
              type="email"
              placeholder ="abc@gmail.com"
              id="email"
              className="border border-gray-300"
              name ="email"
              onChange={changeEventHandler}
              value={input.email}
              />
            </div>
           
            <div>
              <Label htmlFor="password">Password</Label>
              <Input 
              type="password"
              placeholder ="Enter password "
              id="password"
              className="border border-gray-200"
              name="password"
              onChange={changeEventHandler}
              value={input.password}
              />
            </div>
            <div className='flex'>
               <div className='flex items-center justify-between  '>
              <RadioGroup className="flex items-center gap-4 my-4 cursor-pointer" defaultValue="role">
                <div className="student flex items-center gap-3 ">
                    <Input type="radio" value="student" name="role" className="cursor-pointer" id="s1" onChange={changeEventHandler} checked={input.role==="student"} />
                    <Label htmlFor="s1">Student</Label>
                </div>
                <div className="recruter flex items-center gap-3">
                   <Input type="radio" name="role" value="recruter" className="crusor-pointer" id="r1" onChange={changeEventHandler} checked={input.role==="recruter"}/>
                  <Label htmlFor="r1">Recruter</Label>
                </div>
              </RadioGroup>
            </div>
            </div>
            {
                loading ?<Button className='w-full my-4'><Loader2 className='mr-2 h-4 w-4 animate-spin'></Loader2>Please wait</Button>:<Button type="submit" className="bg-black text-white cursor-pointer w-full">Login</Button>
            }
           <span className='text-sm'>Don't have an account ?<Link to="/signup" className='text-blue-600 ml-2'>Signup</Link></span>
        </form>
      </div>
    </div>
  )
}

export default Login