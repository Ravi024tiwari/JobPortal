import express, { Router } from "express"
import { postJob ,getAllJobs,getJobById,getAdminJobs} from "../Controllers/job.controller.js"
import isAuthenticated from "../Middleware/isAuthenticated.js"
export const jobRouter =Router()

jobRouter.post("/post",isAuthenticated,postJob);
jobRouter.get("/getAllJobs",isAuthenticated,getAllJobs);
jobRouter.get("/get/:id",isAuthenticated,getJobById);
jobRouter.get("/getAdminJob",isAuthenticated,getAdminJobs)
