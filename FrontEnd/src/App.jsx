import { Button } from './components/ui/button'
import "./index.css"
import Navbar from './components/Shared/Navbar.jsx'
import Login from './components/Shared/Login.jsx'
import Home from './components/Shared/Home.jsx'
import SingUp from './components/Shared/SingUp.jsx'
import Jobs from './components/Shared/Jobs.jsx'//Here we will create Jobs for by the Admins
import Browse from './components/Shared/Browse.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ViewProfile from './components/Shared/ViewProfile.jsx'
import JobDescription from './components/Shared/JobDescription.jsx'
import Companies from './components/Companies/Companies.jsx'
import CompanyCreate from './components/Companies/CompanyCreate'
import ShowRegisterCompany from './components/Companies/ShowRegisterCompany.jsx'
import AdminJobs from './components/Admin/AdminJobs.jsx'
import PostJob from './components/Admin/PostJob.jsx'
import Applicants from './components/Admin/Applicants.jsx'
import ProtectedRoute from './components/Admin/ProtectedRoute'

//Mana
function App() {

   const appRouter =createBrowserRouter([
    {
     path:"/",
     element:<Home/>
    },
     {
     path:"/login",
      element:<Login/>
    },
    {
      path:"/signup",
      element:<SingUp />
    },
    {
      path:"/jobs",
      element:<Jobs/>
    },
    {
      path:"/browse",
      element:<Browse/>
    },
    {
      path:"/viewProfile",
      element:<ViewProfile />
    },
    {//here we set that descirption and we have to fetch their id and the job 
      path:"/job/descriptions/:id",
      element:<JobDescription/>
    },
    {/**Here start the path of Recruter side */},
    {
      path:"/admin/companies",
      element:<ProtectedRoute><Companies /></ProtectedRoute>
    },
    {
      path:"/admin/companies/create",
       element:<CompanyCreate />
    },
    {
      path:"/admin/companies/:id",
      element:<ShowRegisterCompany/>
    },
    {
      path:"/admin/jobs",
      element:<AdminJobs/>
    },
    {
      path:"/admin/jobs/create",
      element:<PostJob/>
    },
    {
      path:"/admin/jobs/:id/applicants",//jaise hi iss route par aaega hame backend se data fetch krna hoga and usko dispatch krna hoga 
      // and then iss table par aagar usko useselector bhi krna hoga and jb is component par 
      // call lagegi to uss costom hook ko call bhi krna hoga
      element:<Applicants/>
    }
    
   ])
  return (
    <>
    <RouterProvider router={appRouter} />
   </>

  )
}

export default App
