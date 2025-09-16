import express, { Router } from "express"
import { registerCompany,getCompany,getCompanyById,updateCompany } from "../Controllers/company.controller.js"
import isAuthenticated from "../Middleware/isAuthenticated.js"
import { singleUpload } from "../Middleware/muter.js"

export const companyRouter =Router()
//Hame backEnd me file me upload krni hogi multar se and then multar se cloudinary par bhi
companyRouter.post("/register",isAuthenticated,registerCompany)//all things happen only User is Authenticated
companyRouter.get("/getCompany",isAuthenticated,getCompany)
companyRouter.get("/get/:id",isAuthenticated,getCompanyById)
companyRouter.put("/update/:id",isAuthenticated,singleUpload,updateCompany)
