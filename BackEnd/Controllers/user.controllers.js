import { User } from "../Models/users.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../Utils/FileUri.js";
import cloudinary from "../Middleware/Cloudinary.js";

export const RegisterUser = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, password, role } = req.body;
    const file = req.file; //here we get the file uploaded data
    if (!fullName || !email || !phoneNumber || !password || !role) {
      return res.status(401).json({
        message: "something is missing",
        success: false,
      });
    }
    if (!file) {
      return res.status(401).json({
        message: "File uploadation failed..",
        success: false,
      });
    }
    console.log("Data about the file:", file);
    console.log(fullName, email, phoneNumber, password, role);
    //now check that user is already registered or not
    const isUserregisteredAlready = await User.findOne({ email }); //kya user uss email se already registeed hia
    if (isUserregisteredAlready) {
      return res.status(401).json({
        message: "User is already registered..",
        success: false,
      });
    }
    //agar phle se exit nhi karte then password ko hash kro and then user ko create kro
    const hashPassword = await bcrypt.hash(password, 10); //here we hash that password
    if (!hashPassword) {
      return res.status(400).json({
        message: "Hashing of password failed..",
        success: false,
      });
    }
    //agar hash ho gya then userr ko create kro
    const registeedUser = await User.create({
      fullName,
      email,
      password: hashPassword,
      role,
      phoneNumber, //profile link we get after uploading the files into cloudinary then we update and save
      // new registerd user data to get that link
    });
    console.log("The registered User: ", registeedUser);
    return res.status(201).json({
      message: "User is registered successfully..",
      success: true,
      registeedUser, //here we return that registered User
    });
  } catch (error) {
    console.log("User registered failed..", error);
  }
};

//now make the login User
export const Login = async (req, res) => {
  try {
    const { email, password, role } = req.body; //here we fetched the user Loign data
    if (!email || !password || !role) {
      return res.status(401).json({
        message: "Login credentials is missing..",
        success: false,
      });
    }
    //agar saare present hai
    //now compare the password with hash password
    //firstly find that registedUser is there account made or not
    let user = await User.findOne({ email }); //find with
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email",
        success: false,
      });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user?.password); //user ka hash password
    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Password is incorrect",
        success: false,
      });
    }
    //now check for the role
    const registeredUserRole = user.role;
    if (role !== registeredUserRole) {
      return res.status(401).json({
        message: "Role is user is incorrect",
        success: false,
      });
    }
    //now login the User
    const tokenData = {
      userId: user?._id,
    };
    const token = jwt.sign(
      //here we genereate that registed user
      tokenData,
      process.env.TOKEN_SECRET_KEY,
      { expiresIn: "1d" }
    ); //here we create the token
    //now store the token into cooke
    user = {
      //after get logged In we find the RegisteredUser Detail from there we send the Logged In User credentials
      _id: user.id,
      fullName: user.fullName,
      phoneNumber: user.phoneNumber,
      email: user.email,
      role: user.role,
      profile: user.profile,
    };
    return res
      .status(201)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
      })
      .json({
        message: `User logged in successfully :${user.fullName}`,
        success: true,
        user, //here we send the User from the FrontEnd
      });
  } catch (error) {
    console.log("Login of User failed..", error);
  }
};
//Now we learn about logOut the User..
export const LogOut = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "LogOut successfully",
      success: true,
    });
  } catch (error) {
    console.log("Failed during logOut of the User..");
  }
};

//update the profile
export const UpdateProfile = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, bio } = req.body;
    let { skills } = req.body;
    // if (typeof skills === "string") {
    //   skills = JSON.parse(skills); // convert back to array
    // }
    console.log(skills);
    // ["Dsa", "web"]

    console.log(
      "Data from FrontEnd to backend:",
      fullName,
      email,
      phoneNumber,
      bio,
      skills
    );
    const file = req.file; //here we get the requerested file and here we use the middleware of multar
    //we have to update the file as well
    //cloudinary
    //ye cloudinay ki file hum database me rakhenge usko use krne ke lie
    const fileUri =getDataUri(file);//here we send the dataUi
    const cloudResponse =await cloudinary.uploader.upload(fileUri.content);//here we directly called the uploader here
    //To upload file on Cloudinary by memoryStorage

    //Now we will set the resume path into the Cloudinary
    console.log("Uploaded file on cloudinay:",cloudResponse);
    //agar saare lie krthe hai
    const skillArray = skills.split(","); //isko split krdo with in the array
    const userId = req.id; //to get from the middleware Authentication..
    let user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({
        message: "User not found..",
        success: false,
      });
    }
    //jo bhi aaye usko update kr do ..jaarori nhi hai ki sab kuch hi update kiya jaae
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skillArray; //here we updating the data

    //resume from cloudinary comes later here
    if(cloudResponse){
      user.profile.resume =cloudResponse?.secure_url;//Here we get that secure Url from the Clouinary
      user.profile.resumeOriginalName =file?.originalname;//save the original file name on database
      //uss current User ke andar bhi original name save kar diya
    }//save the cloudinary url
    await user.save(); //save that user

    user = {//After getting url we set the cloudinary
      _id: user.id,
      fullName: user.fullName,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: {
        bio: bio,
        skills: skills, //here we store the Skills Array to
        resume: user?. resume|| "", //Here we setup the Resume
        resumeOriginalName:user?.profile?.resumeOriginalName//ye wala response ke lie hai 
      },
    };

    return res.status(200).json({
      //here we update the profie...
      message: "profile updated successfully",
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);
  }
};
