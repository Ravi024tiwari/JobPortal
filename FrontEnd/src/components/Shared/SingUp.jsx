import React, { useState } from "react";
import Navbar from "./Navbar.jsx";
import { Label } from "../ui/label.jsx";
import { Input } from "../ui/input.jsx";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group.jsx";
import { Button } from "../ui/button.jsx";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPONT } from "@/utils/constants.js";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import { setloading } from "@/Redux/AuthSlice.js";
function SingUp() {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
    file: "",
    phoneNumber: "",
    role: "",
  });
  const navigate = useNavigate(); //Here we get the
  const { loading } = useSelector((store) => store.auth); //Here we get that data of Stored authUser..
  const dispatch =useDispatch()
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log("Input value after filling signUp form", input);

    try {
      dispatch(setloading(true))
      // To follow the form data
      const formData = new FormData(); //Here we use FormData
      formData.append("fullName", input.fullName); //Jab
      formData.append("email", input.email);
      formData.append("password", input.password);
      formData.append("role", input.role);
      formData.append("phoneNumber", input.phoneNumber);
      if (input.file) {
        formData.append("file", input.file);
      }
      const res = await axios.post(`${USER_API_ENDPONT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      // Here we get the response from the Backend
      if (res) {
        console.log("Response from backend:", res);
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
    finally{
      setloading(false)//Here we setup to setLoading to False value
    }
  };
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-6xl mx-auto">
        <form
          onSubmit={onSubmitHandler}
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5 text-center">Sign-up</h1>
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              type="text"
              placeholder="Enter full Name"
              id="fullName"
              className="border border-gray-300"
              value={input.fullName}
              name="fullName"
              onChange={changeEventHandler}
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              placeholder="abc@gmail.com"
              id="email"
              className="border border-gray-300"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
            />
          </div>
          <div>
            <Label htmlFor="number">Phone Number</Label>
            <Input
              type="number"
              placeholder="Enter Phone Number"
              id="number"
              className="border border-gray-300"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              type="password"
              placeholder="Enter password "
              id="password"
              className="border border-gray-200"
              name="password"
              value={input.password}
              onChange={changeEventHandler}
            />
          </div>
          <div className="flex">
            <div className="flex items-center justify-between  ">
              <RadioGroup
                className="flex items-center gap-4 my-4 cursor-pointer"
                defaultValue="role"
              >
                <div className="student flex items-center gap-3 ">
                  <Input
                    type="radio"
                    value="student"
                    name="role"
                    className="cursor-pointer"
                    id="s1"
                    onChange={changeEventHandler}
                    checked={input.role === "student"}
                  />
                  <Label htmlFor="s1">Student</Label>
                </div>
                <div className="recruter flex items-center gap-3">
                  <Input
                    type="radio"
                    name="role"
                    value="recruter"
                    className="crusor-pointer"
                    id="r1"
                    onChange={changeEventHandler}
                    checked={input.role === "recruter"}
                  />
                  <Label htmlFor="r1">Recruter</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="flex items-center w-[50%] justify-center mx-auto">
              <Label htmlFor="img" className="mx-4">
                Profile
              </Label>
              <Input
                type="file"
                name="file"
                id="img"
                placeholder="upload profile"
                className="cursor-pointer"
                onChange={changeFileHandler}
              />
            </div>
          </div>

          {loading ? (
            <Button className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>Please
              wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="bg-black text-white cursor-pointer w-full"
            >
              SingUP
            </Button>
          )}

          <span className="text-sm">
            Already have an account ?
            <Link to="/login" className="text-blue-600 ml-2">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default SingUp;
