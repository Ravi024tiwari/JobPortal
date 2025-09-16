import express, { Router } from "express"
import { RegisterUser,Login,LogOut,UpdateProfile } from "../Controllers/user.controllers.js"
import isUserAuthenticated from "../Middleware/isAuthenticated.js"
import { singleUpload } from "../Middleware/muter.js";//Here we go to middleware of singleUpload

export const userRouter =Router()

userRouter.post('/register',singleUpload,RegisterUser);//here we not userr multar to upload the profile pic 
userRouter.post('/login',Login);//here we do login the user
userRouter.get("/logout",LogOut)//here we logOut the logged in User
//here we use the multar uploading of file
userRouter.put("/profile/update", isUserAuthenticated,singleUpload,UpdateProfile);//updation of profile is possible only when the user is logged in 





