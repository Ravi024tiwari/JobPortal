import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import React from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { LogOut, LogOutIcon, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/Redux/AuthSlice.js";

function Navbar() {
  //Here we think about the role of user{student || recruter}
  const { user } = useSelector((store) => store.auth); //desstruct the LoggedIn user//agar False hoga to false nhi to true
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const LogOutHandler = (e) => {
    dispatch(setUser(null)); //here we dispatch the current data from the user Redux
    navigate("/");
  };
  console.log(user?.fullName); //tab mere user Null ho jaaega
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div>
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#f83002]">Portal</span>{" "}
          </h1>
        </div>
        <div className="flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5">
            {user && user?.role === "recruter" ? ( //Wrapping into JSX
              <>
                <li>
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
                <li>
                  <Link to="/admin/companies">Companies</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/jobs">Jobs</Link>
                </li>
                <li>
                  <Link to="/browse">Browse</Link>
                </li>
              </>
            )}
          </ul>
          {!user ? ( //Here we setup the profile
            <div className="flex gap-5 items-center">
              <Button
                asChild
                variant="outline"
                className="text-blue-400 cursor-pointer hover:bg-[#6A38C2]"
              >
                <Link to="/login">Login</Link>
              </Button>
              <Button
                asChild
                className="text-red-400 cursor-pointer hover:bg-blue-400"
                variant="outline"
              >
                <Link to="/signup">SingUp</Link>
              </Button>
            </div>
          ) : (
            //This is when use is logggedIn
            <Popover className="">
              <PopoverTrigger asChild>
                <Avatar>
                  <AvatarImage
                    className="h-[3rem] w-[3rem] cursor-pointer"
                    src="https://static.vecteezy.com/system/resources/previews/024/183/525/non_2x/avatar-of-a-man-portrait-of-a-young-guy-illustration-of-male-character-in-modern-color-style-vector.jpg"
                  ></AvatarImage>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 shadow-2xl pl-2">
                <div className="absolute inset-0 bg-white/80 backdrop-blur-md -z-10 rounded-md"></div>

                <div className="flex gap-4 space-y-2">
                  <Avatar>
                    <AvatarImage
                      className="h-[3rem] w-[3rem] cursor-pointer"
                      src="https://static.vecteezy.com/system/resources/previews/024/183/525/non_2x/avatar-of-a-man-portrait-of-a-young-guy-illustration-of-male-character-in-modern-color-style-vector.jpg"
                    ></AvatarImage>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{user?.fullName}</h4>
                    <p className="text-sm text-muted-foreground">
                      Lorem ipsum dolor sit amet.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col text-gray-600 my-2">
                  {
                    user && user?.role==="student" ?(
                     <div className="flex w-fit items-center gap-2 cursor-pointer ">
                    <User2 />
                    <Button className="text-blue-600" variant="link">
                      <Link to="/viewProfile"> View Profile</Link>
                    </Button>
                  </div>
                  ):(<>
                    </>)
                  }
                 
                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    <LogOutIcon className="text-blue-600" />
                    <Button
                      className="text-blue-600 cursor-pointer"
                      variant="link"
                      onClick={LogOutHandler}
                    >
                      LogOut
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
