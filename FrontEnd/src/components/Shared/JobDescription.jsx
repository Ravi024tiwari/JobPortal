import React, { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSingleJob } from "../../Redux/JobSlice.js";
import axios from "axios";
import { APPLICATION_API_ENDPOINT, JOB_API_ENDPOINT } from "@/utils/constants";
import { setUser } from "../../Redux/AuthSlice.js";
import { toast } from "sonner";

const JobDescription = () => {
  //Condition of Showing the ApplyJob Button
  //Here the Question arise how we get that Id of a particular job Description
  //Yha par uss particular id wala fetch karke dispatch kar sakte hai
  {
    /**Now think condition of Apply jobs if the current logged in User not applied the appli.. */
  }

  const { id } = useParams(); //here we get jobId//jab jab id change hogi tab-tab call lagegi
  console.log("The current job id:", id);
  //Now call from here
  const { user } = useSelector((store) => store.auth); //here we get that user
  const dispatch = useDispatch();
  //Here we set
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const SingleJob = await axios.get(`${JOB_API_ENDPOINT}/get/${id}`, {//yha se singleJOb liya
          // now he will get that api
          withCredentials: true,
        });
        if (SingleJob.data.success) {
          //Yhs par kewal single job data aaega
          dispatch(setSingleJob(SingleJob?.data?.job)); //here we set the single Job only in redux
          // and we use useSelector to get that single job
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob(); //now we call them call hone ke baad selet kar lenge
  }, [id, dispatch, user?._id]); //jab bhi id change ho turant call ho jana

  const { singleJob } = useSelector((store) => store.Job); //yha se store se mai job launga

  // const isInitaillyApplied =
  //   singleJob?.application?.some(
  //     (application) => application.applicant === user?._id
  //   ) || false;
  // //nhi to vo false dega...
  // const [isApply, setIsApply] = useState(isInitaillyApplied);
  const [isApply, setIsApply] = useState(false);

useEffect(() => {
  if (singleJob && user) {//aga job and use dono mil gye then
    const alreadyApplied = singleJob?.application?.some(
      (application) => application.applicant?._id === user?._id//jo uss job applied user ki id hai usse
    );
    setIsApply(alreadyApplied);
  }
}, [singleJob, user]);


  //initially either true or False
  //Now we apply the job Here if we not applied it already
  const applyJobHandler = async (e) => {
    try {
      const applyJobResponse = await axios.get(
        `${APPLICATION_API_ENDPOINT}/apply/${id}`,
        {
          //this job have to apply if its clickable
          withCredentials: true,
        }
      );
      //Now we get Response from backend with jobId and userId and as well as application Id
      if (applyJobResponse.data.success) {
        toast.success(applyJobResponse.data.message); //its will say applied job successfull
        //and then navigate to home page
        console.log("The applied job Response from backend:", applyJobResponse);
        //when we apply the job successlfy re-render the state
        setIsApply(true); //here store ture
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
      setIsApply(false);
    }
  };
  return (
    <div className="max-w-7xl mx-auto my-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-xl">{singleJob?.title}</h1>
          <div className="flex items-center gap-2 mt-4">
            <Badge className="text-blue-700 font-bold" variant="ghost">
              {singleJob?.position} Position
            </Badge>
            <Badge className="text-[#f83602] font-bold" variant="ghost">
              {singleJob?.salary} LPA
            </Badge>
            <Badge className="text-[#7209b7] font-bold" variant="ghost">
              {singleJob?.jobType}
            </Badge>
          </div>
        </div>
        <Button
          onClick={!isApply ? applyJobHandler : null}
          disabled={isApply}
          className={`rounded-lg ${
            isApply
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-black text-white hover:bg-blue-400 cursor-pointer"
          }`}
        >
          {isApply ? "Already Applied" : "Apply Now"}
        </Button>
      </div>
      <h1 className="border-b-2 border-b-gray-300 font-medium my-5 py-4">
        {singleJob?.description}
      </h1>
      <div className="my-4">
        <h1 className="font-bold my-1 ">
          Role :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.title}
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Location :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.location}
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Description :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.description}
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Experience :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.experienceLevel}
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Salary :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.salary} Lakh
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Total applicants :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.application.length}
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Posted Date :{" "}
          <span className="pl-4 font-normal text-gray-800">
            {singleJob?.createdAt.split("T")[0]}
          </span>
        </h1>
      </div>
    </div>
  );
};

export default JobDescription;
