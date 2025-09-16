import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import FilterCard from "./FilterCard.jsx";
import Job from "./Job.jsx";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
const Jobs = () => {
  // Here we const jobArray =[1,2,3,4,5,6,7,8]
  //Here we also show the all the jobs created in the Backend
  const { allJobs, searchQuery } = useSelector((store) => store.Job); //here we get all Jobs by using the useSelector
  const [filteredJobs, setFilteredJobs] = useState(allJobs);

  useEffect(() => {
    if (searchQuery) {
      const filterJob = allJobs.filter((job) => {
        const query = searchQuery.toLowerCase();
        return (
          (job.title && job.title.toLowerCase().includes(query)) ||
          (job.description && job.description.toLowerCase().includes(query)) ||
          (job.location && job.location.toLowerCase().includes(query)) ||
          (job.salary && job.salary.toString().toLowerCase().includes(query))
        );
      });
      setFilteredJobs(filterJob); //filterJob ke andar saare filter jobs ko render kar denge
    } else {
      setFilteredJobs(allJobs);
    }
  }, [allJobs, searchQuery]);
  return (
    <div>
      <Navbar />
      {/*Its a Filter of Jobs to get a Specific Jobs */}
      <div className="max-w-7xl mx-auto mt-5 ">
        <div className="flex gap-5">
          <div className="w-[20%]">
            <FilterCard />
          </div>

          {filteredJobs.length <= 0 ? (
            <span>Job not found</span>
          ) : (
            <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
              <div className="grid grid-cols-3 gap-4">
                {filteredJobs.length > 0 &&
                  filteredJobs.map(
                    (
                      job //Here we pass the Props to send the Jobs of that particular jobs Details from cliked Job
                    ) => (
                      <motion.div
                      initial={{opacity:0,x:100}}
                      animate={{opacity:1,x:0}}
                      exit={{opacity:0,x:100}}
                      transition={{duration:0.3}}
                      >
                        <Job key={job?._id} item={job} />
                      </motion.div>
                    )
                  )}
              </div>
            </div>
          )}
        </div>
      </div>
      {/*Here we Show the Jobs Array Here we will show all the jobs By Mapping all the jobs in it*/}
    </div>
  );
};

export default Jobs;
