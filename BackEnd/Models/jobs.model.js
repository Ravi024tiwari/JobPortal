import mongoose,{Schema} from "mongoose"

const JobSchema =Schema({
  title:{
    type:String,
    required:true,
  },
  description:{
    type:String,
  },
 salary:{
    type:Number,
    required:true
 },
 experienceLevel:{
   type:Number,
   required:true
 },
 location:{
    type:String,
    required:true
 },
 jobType:{
    type:String,
    required:true
 },
 position:{
    type:Number,
    required:true
 },
 company:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Company",
    required:true
 },
 created_by:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
 },
 application:[
    {
        type:mongoose.Schema.Types.ObjectId,//jo bhi user jiss job par application banaega..
        ref:"Application"
    }
 ],
},{timestamps:true})

export const Job =mongoose.model("Job",JobSchema)