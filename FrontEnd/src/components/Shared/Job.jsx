import React from 'react'
import { Button } from '../ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import { Badge } from '../ui/badge'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Job = ({job}) => {//here we pass the individual jobs from the Redux toolkit
    const navigate =useNavigate();//here we Navigate through this page to another page
   
    const jobId="123";//its the static 
  return (
    <div className='p-5 rounded-md shadow-xl bg-white border border-gray-200'>
        <div className='flex items-center justify-between'>
         <p className='text-sm text-gray-500'>2 days ago</p>
        <Button variant='outline' className='rounded-full' size='icon'><Bookmark/></Button>
        </div>
        
        <div className='flex items-center gap-2 my-2'>
        <Button>
            <Avatar>
                <AvatarImage className='h-15 w-15' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEFUaT8V4-_21iVnEaf3jCpMBQNVxDlfpaCA&s'/>
            </Avatar>
        </Button>
        <div>
            <h1 className='font-bold text-lg'>Company Name</h1>
            <p className='font-md text-gray-500'>India</p>
        </div>
        
        </div>
        <div>
            <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
            <p className='text-sm text-gray-600'>{job?.description}</p>
        </div>
         <div className='flex items-center gap-2 mt-4'>
                    <Badge  className="text-blue-700 font-bold" variant="ghost">{job?.position} Position</Badge>
                    <Badge  className="text-[#f83602] font-bold" variant="ghost">{job?.salary} LPA</Badge>
                    <Badge  className="text-[#7209b7] font-bold" variant="ghost">{job?.jobType}</Badge>
        
                </div>
                <div className='flex items-center gap-4 mt-4'>
                    {/*Here we navigate them*/}
                    <Button variant="outline" onClick={()=>navigate(`/job/descriptions/${job?._id}`)}>Details</Button>
                    <Button className="bg-[#7209b7] text-white cursor-pointer">Save for later</Button>
                </div>
    </div>
  )
}

export default Job