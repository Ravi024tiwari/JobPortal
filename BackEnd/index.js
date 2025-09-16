import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import dbConnection from "./DbConnect/dbConnection.js"
import { userRouter } from "./routes/user.routes.js"
import { companyRouter } from "./routes/company.routes.js"
import { jobRouter } from "./routes/job.router.js"
import { applicationRouter } from "./routes/application.route.js"

const app =express()
//addup of middleware
dotenv.config()
const corsoptions ={
    origin:'http://localhost:5173',
    credentials:true
}
app.use(cors(corsoptions))


app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())


app.listen( process.env.PORT ||3000, ()=>{
  console.log( `Server is listening at PORT:${process.env.PORT}`)
  dbConnection();
})

//here we make the routes to connect with them
app.use('/api/v1/user',userRouter);//her we route them 
app.use("/api/v1/company",companyRouter);
app.use("/api/v1/job",jobRouter)
app.use("/api/v1/application",applicationRouter)