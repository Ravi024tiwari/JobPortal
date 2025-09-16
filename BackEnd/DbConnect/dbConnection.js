import mongoose from "mongoose";

const dbConnection =async()=>{
    try {
        const dataConnection =await mongoose.connect(`${process.env.MONGODB_URL}`)
        if(dataConnection){
            console.log("MongoDb connectted Successfully..")
        }
    } catch (error) {
        console.log("There is error during connection of database..",error)
    }
}

export default dbConnection;//here we connect that databaase