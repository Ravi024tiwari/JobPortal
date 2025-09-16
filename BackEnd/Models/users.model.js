import mongoose,{Schema} from "mongoose";

const UserSchema =Schema({
   fullName:{
       type:String,
       required:true
   },
   email:{
      type:String,
      unique:true,
      required:true,
   },
   phoneNumber:{
    type:Number,
    required:true
   },
   password:{
    type:String,
    required:true
   },
   role:{
    type:String,
    enum:["student","recruter"],
    required:true
   },
   profile:{
    bio:{type:String},
    skills:[{type:String}],
    resume:{type:String},
    resumeOriginalName:{type:String},// here we store the Original name in the resume
    company:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Company",//Company model ka connection between company table and User table model
    },
    profilePhoto:{
        type:String,
        default:"",
    },
},
},{timestamps:true});

export const User =mongoose.model("User",UserSchema)

export default User;