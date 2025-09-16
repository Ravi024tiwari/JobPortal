import express, { Router } from "express"
import isAuthenticated from "../Middleware/isAuthenticated.js"
import {applyJob,getApplicants,getAppliedJob,updateStatus} from "../Controllers/appication.controller.js"
export const applicationRouter =Router()

applicationRouter.get("/apply/:id",isAuthenticated,applyJob)
applicationRouter.get("/getAllJob",isAuthenticated,getAppliedJob)
applicationRouter.get("/:id/applicants",isAuthenticated,getApplicants)
applicationRouter.post("/status/:id/update",isAuthenticated,updateStatus)


