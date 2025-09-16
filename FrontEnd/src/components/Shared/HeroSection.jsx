import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Search } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setJobSearchByText, setSearchQuery } from '@/Redux/JobSlice'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
  //in the hero section we will seach all the jobs created by the admin of that jobtype and show on the browse
  const [query,setQuery] =useState("")
  const  dispatch = useDispatch()
  const navigate =useNavigate();//here we navigate that browse page when we want to get all searchQueryJobs
  const {searchQuery} =useSelector((store)=>store.Job)

  const searchJobHandler =()=>{
  dispatch(setSearchQuery(query));//pahle jo bhi query hamne search ki uski value ko rdux me store krwa di gyi..
  navigate("/browse")//now make the browse page and get all the searched jobs
  
  }
  
  return (
    <div className='text-center'>
        <div className='flex flex-col gap-5 justify-center'>
        <span className='mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#f83002] font-medium'>No.1 JobHunt WebSite</span>
        <h1 className='text-5xl font-bold '>Search ,Apply  & <br /> Get your<span className='text-[#6A3862]'> Dream Job</span></h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. erendis eos, aliquid maiores ratione adipisci quisquam pariatur. Libero placeat porro cum impedit fugit?
        </p>
        <div className='flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center mx-auto gap-4'>
            <input type='text' 
            placeholder='find your dream Jobs'
            name='job'
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            className='outline-none border-none w-full' />
            <Button className="rounded-full bg-[#6A3862] cursor-pointer" onClick={searchJobHandler}>
                <Search className='h-6 w-6 text-black cursor-pointer' color='white'  />
            </Button>
        </div>
        </div>
        
    </div>
  )
}

export default HeroSection