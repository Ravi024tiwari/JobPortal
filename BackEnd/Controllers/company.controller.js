import cloudinary from "../Middleware/Cloudinary.js";
import {Company} from "../Models/company.model.js"
import getDataUri from "../Utils/FileUri.js";

export const registerCompany =async(req,res)=>{
    try {
        const {companyName} =req.body;//here we register that company
        if(!companyName){
            return res.status(401).json({
                message:"Company credentials is missing",
                success:false
            })
        }
        //kya check kro kya vo company pahle se exit krti hai ya nhi
        let company =await Company.findOne({name:companyName});//kya ye exit krta hai ya nhi
        if(company){
            return res.status(409).json({
                message:"Company is already registered..",
                success:false
            })
        }
        //Now create Company document 
        company =await Company.create({//job bhi create kiya hai vo {from axios se }=>res.data.company ke under me aaega
            name:companyName,
            userId:req.id //here we store that kaon recrutur comapany ko create kar rha hai
        })
        if(!company){
            return res.status(401).json({
                message:"Company registration is failed..",
                success:false
            })
        }
        //agar company create ho gyi then return kar do
        //Here we find that createdCompany
        company =await Company.findById(company?._id).populate(
        {
            path:"userId"//here we fetched that Created UserId
        })
        return res.status(201).json({
            message:"Company registred successfull..",
            success:true,
            company
        })
    } catch (error) {
        console.log(error);
    }
}

//Get that company that current User Registered...

export const getCompany =async(req,res)=>{
    try {
        const userId =req.id;
        if(!userId){
            return res.status(401).json({
                message:"User is not Logged In..",
                success:false
            })
        }
        //now find that registed comapnay
        let companies =await Company.find({userId});//usme userId ke respect me dhoodo
        if(companies.length==0){
            return res.status(402).json({
                message:"User does not registered Any Comapany..",
                success:false
            })
        }
        //now we will return all registed company
        return res.status(201).json({
            message:"Successfully fetch all User registered company..",
            success:true,
            companies
        })
    } catch (error) {
        console.log(error)
    }
}

//Now fetch company by Their id

export const getCompanyById =async(req,res)=>{
    try {
        const {id} =req.params;//here we fetch that id from the frontEnd
        if(!id){
            return res.status(401).json({
                message:"Company id is missing..",
                success:false
            })
        }
        const company =await Company.findById(id)//here we fetch that registed company from the frontEnd
        if(!company){
            return res.status(401).json({
                message:"company not found..",
                success:false
            })
        }
        //now we return that registed company
        return res.status(201).json({
            message:"Successfully fetched Company..",
            success:true,
            company
        })
    } catch (error) {
        console.log(error)
    }
}

//update company Data
export const updateCompany =async(req,res)=>{
    try {
        const {name,description,website,location} =req.body;
        const file =req.file;

        //cloudinary aaege to upload files
        const fileUri =getDataUri(file)//Here we get that uri data
        //then upload on Clodinary
        const cloudResponse =await cloudinary.uploader.upload(fileUri?.content)//here we upload on cloudinary
        const logo =cloudResponse?.secure_url;//here we get that cloudinary Url

        const updateData ={name,description,website,location,logo}
        const company =await Company.findByIdAndUpdate(req.params.id,updateData,{new:true});

         if(!company){
            return res.status(401).json({
                message:"Company updation is failed..",
                success:false 
            })
         }
         //uske baad update  kar do
         return res.status(201).json({
            message:"company updation is successfull",
            success:true,
            company
         })
    } catch (error) {
        console.log(error)
    }
}