import React, { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import HeroSection from './HeroSection.jsx'
import CategoryCarousal from './CategoryCarousal.jsx'
import LatestJob from './LatestJob.jsx'
import Footer from './Footer.jsx'
import useSetAllJobs from '@/hooks/useSetAllJobs.js'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
function Home() {
  //Here we call them to fetch all the jobs 
  useSetAllJobs() // ye maine call kar diye taaki vo dispatch ho sake
  console.log("SetFetch jobs hooks call successfully")
  const {user} =useSelector((store)=>store.auth);//Here we get auth User
  const navigate =useNavigate();//Here we do navigation
  useEffect(()=>{
   if(user?.role==="recruter"){
    navigate("/admin/companies");//Here we render the Home page for Recruter
   }
  },[])
  return (
    <div>
      <Navbar />
      <HeroSection />
      <CategoryCarousal/>
      <LatestJob />
      <Footer />
    </div>
  )
}

export default Home