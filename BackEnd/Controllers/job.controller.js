import { Job } from "../Models/jobs.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirments,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    //console.log(title,description,requirments,salary,location,jobType,experience,position,companyId)
    const userId = req.id; // here we fetched that Authenticated User id..
    if (
      !title ||
      !description ||
      !requirments ||
      !salary ||
      !location ||
      !jobType ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(401).json({
        message: "Post job credentials is incomplete..",
        success: false,
      });
    }
    const job = await Job.create({
      title,
      description,
      requirments: requirments.split(","),
      location,
      jobType,
      salary,
      experienceLevel: experience,
      position,
      company: companyId,
      created_by: userId,
    });

    return res.status(201).json({
      message: "New job created Successfully",
      success: true,
      job,
    });
  } catch (error) {
    console.log(error);
  }
};

//get all job postby that logged In user by using Filtering

export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || ""; // here we filter the request from the query which the frontEnd send
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } }, //first query on title
        { description: { $regex: keyword, $options: "i" } }, //its query from the description
      ],
    };
    //now find the jobs based on the query that we  have generate this
    const jobs = await Job.find(query)
      .populate({
        path: "company", //jis company me job Create kiye hai usko populate bhi kar diye..to show more data
      })
      .sort({ createdAt: -1 }); // here we find their job by query that we generate
    if (!jobs) {
      return res.status(400).json({
        message: "Job not found",
        success: false,
      });
    }

    return res.status(201).json({
      message: "Successfully fetched the job by query..",
      success: true, //here when we fetch the job then send its true not the false object
      jobs,
    });
  } catch (error) {
    console.log(error);
  }
};

//Find job by jobId
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id; // here we get that id
    if (!jobId) {
      return res.status(401).json({
        message: "Job Id is not fetched..",
        success: false,
      });
    }
    const job = await Job.findById(jobId).populate({
      path: "application",
      populate: {
        path: "applicant",
      },
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found..",
        success: false,
      });
    }
    //ab to job mil hi chuki hogi
    return res.status(200).json({
      message: "Successfully fetched the job",
      success: true,
      job,
    });
  } catch (error) {
    console.log(error);
  }
};

//Admin kitne job create kra hai abhi tak

export const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id; //here we get Logged in Admin Id
    const jobs = await Job.find({ created_by: adminId }).populate({
      path: "company",
      created: -1,
    }); //here we get that Job by User
    if (!jobs) {
      return res.status(400).json({
        message: "Jobs not found",
        success: false,
      });
    }
    return res.status(201).json({
      message: "Successfully fetched all jobs ..",
      success: true,
      jobs,
    });
  } catch (error) {
    console.log(error);
  }
};
