import {Application} from "../Models/applications.models.js"
import {Job} from "../Models/jobs.model.js"

//here we apply job 
export const applyJob =async(req,res)=>{
    try {
        const userId =req.id;//ye to auth user se hi mil jaaegi 
        const jobId =req.params.id;// here we get that particular job from id...
        if(!jobId){
            return res.status(400).json({
                message:"JobId is required",
                success:false
            })
        }
        //check that user is Already allied the job
        const existingApplication =await Application.findOne({job:jobId ,applicant :userId})
        //Kya vo current loggedIn user already vo particular job apply kar chuka hi
        if(existingApplication){
            return res.status(400).json({
                message:"User is already applied for this job..",
                success:false
            })
        }
        //now we apply that application for the job
        //check if the Job exit
        let job =await Job.findById(jobId);//vo particular job find kar li
        if(!job){
            return res.status(404).json({
                message:"Job not found..",
                success:false
            })
        }
        //now apply the job
        //agar vo job apply nhi kiya to ek document create karenge and then uss job par apply karenge
        const newApplication =await Application.create({
            job:jobId,
            applicant:userId//Here we have this
        })//ek nyi application create kar di
        //yha par ek application create kar lia now push that application into that job array
        job.application.push(newApplication._id);//here we push that application on that given job
        await job.save() // here save that job

        return res.status(200).json({
            message:"job application applied successfully",
            success:true,
            newApplication
        })
    } catch (error) {
        console.log(error)
    }
}

//here we get all the applied job of that current user

export const getAppliedJob =async(req,res)=>{
    try {
        const userId =req.id;//here the logged in applicant Id...which applies their jobs
        const application = await Application.find({applicant:userId}).sort({createdAt:-1})
        .populate({//here we get all the data of each applied application
            path:'job',
            options:{sort:{createdAt:-1}},
            populate:{
                path:'company',
                options:{sort:{createdAt:-1}}//here we sort and populate then
            }
        })//here the applicant id of the currLogged IN user
        if(application.length==0){
            return res.status(404).json({
                message:"Current User not applied any Job.",
                success:false
            })
        }
        //now here we get that all applied job by applicant
      return res.status(200).json({
        message:"Job fetched Successfully",
        success:true,
        application
      })
    } catch (error) {
        console.log(error)
    }
}

//export const getApplicant
//Here Admin check for given job how many User applied the job

export const getApplicants =async(req,res)=>{
   try {
     const jobId =req.params.id;//here the id of that particular job//id of that par
     const userId =req.id;
 
     const job =await Job.findById(jobId).populate({
         path:'application',
         options:{sort:{createdAt:-1}},
         populate:{
             path:'applicant'//
         }
     })
     if(!job){
         return res.status(404).json({
             message:"Job not found..",
             success:false
         })
     }
     return res.status(201).json({
         message:"appliant get successfully..",
         success:true,
         job
     })
   } catch (error) {
      console.log(error)
   }
}

//update status
export const updateStatus =async(req,res)=>{
    try {
        const {status} =req.body;
        const applicationId =req.params.id;
        if(!status){
            return res.status(400).json({
                message:"status is required..",
                success:false
            })
        }
        //find the application by applicant id
        const application =await Application.findOne({_id:applicationId})
        if(!application){
            return res.status(400).json({
                message:"Message application not found..",
                success:false
            })
        }

        //update status
        application.status =status.toLowerCase();
        application.save();

        return res.status(201).json({
            message:"Successfully update the status",
            success:true,
            application
        })
    } catch (error) {
        console.log(error)
    }
}
