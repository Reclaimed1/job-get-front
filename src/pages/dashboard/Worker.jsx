import React, { useEffect } from "react";
import { useState } from "react";
import * as userService from "../../services/uploadImage.service";
export default function Worker() {
  const [search, setSearch] = React.useState("");
  const [jobs, setJobs] = React.useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
      const [showModal, setShowModal] = useState(false);
      const [already,setAlready]=useState(true);
        const handleOpen = (job) => {
        setSelectedJob(job);
        setShowModal(true);
          if(job.applicants.some((appli)=>appli.applicant===userId)){
           setAlready(true);
          }else{
          setAlready(false);
          }
      };
  const handleClose = () => {
    setSelectedJob(null);
    setShowModal(false);
  };
  const filteredJobs = jobs.filter(
    (job) =>
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.city?.toLowerCase().includes(search.toLowerCase())
  );
const [file,setFile]=useState(null);
const [userName,setUserName]=useState('');
const [email,setEmail]=useState('');
const [number,setNumber]=useState('');
const [showImage, setShowImage]=useState(true);
const [image, setImage]=useState(null);
const [userId, setUserId]=useState("");
const [jobApplied, setJobApplied]=useState([]);
useEffect(()=>{
    const user=JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");
        if (!token) {
    window.location.href = "/login";
        }
        if (user.role!=="worker"){
            alert("only workers are allowed");
            window.location.href = "/login";
        }
    const fetchData=async()=>{
    const userDetails=await userService.getUserInfo(user.id);
    const allJobs=await userService.getJobs();
    const userApplied=await userService.getUserApplied(userDetails.data._id);
    console.log(userApplied);
    setJobApplied(userApplied);
    setJobs(allJobs);
    setUserId(userDetails.data._id);
   setUserName(userDetails.data.name);
    setEmail(userDetails.data.email);
    setNumber(userDetails.data.phone);
    setImage(userDetails.data.profileImage);
    if(userDetails.data.profileImage===null){
                setShowImage(false);
            }
    }
fetchData();
   
},[])
const handleDeleteAppli=async(appliId)=>{
  try {
    const response=await userService.deleteApplication(appliId);
    alert("Application cancelled successfully");
    window.location.reload();
  } catch (error) {
    console.log(error);
  }
}
const handleFileChange=(e)=>{
    setFile(e.target.files[0]);
}
const handleUpdateImage=async()=>{
try {
    const data = await userService.uploadImage({ id: userId, file });
  alert("Upload successful!");
  windows.location.reload();  
} catch (error) {
    console.log(error);
    alert("Image upload failed");
}
}

const handleLogout=()=>{
    userService.handleLogout();
}
const handleApplyJob=async()=>{
  try {
    const dataJ={
      jobId:selectedJob._id,
      workerId: userId,
      employerId:selectedJob.employerId._id
    }
    const apply=await userService.applyJob(dataJ);
    console.log(apply);
  } catch (error) {
    alert("error applying for job");
  }
}
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">
        Welcome, {userName}
      </h1>
      <div className="flex justify-between">
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8 min-w-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Your Profile</h2>
        <div className={`${showImage?'hidden':'block'}`}>
            <input type="file" onChange={handleFileChange}/>
            <button onClick={handleUpdateImage} className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Update Profile Image</button>
        </div>
        <img className={`${showImage?'block':'hidden'} w-[100px] h-[100px] rounded-full`} src={image} alt="profile" />
        <div className="space-y-2 text-gray-600">
          <p><strong>Email:</strong> {email}</p>
          <p><strong>phone Number:</strong> {number}</p>
          <p><strong>Rating:</strong> ⭐4.8</p>
        </div>
        <div className="flex items-center justify-between w-full">
        <button className="py-1.5 px-4 bg-green-500 rounded-md text-white">Edit profile</button>
        <button onClick={handleLogout} className="py-1.5 px-4 bg-red-500 rounded-md text-white">Log Out</button>
      </div>
      </div>
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 min-w-xl h-[300px] ">
        <h1 className="text-[20px] font-[700]">List of Applied Job</h1>
        <div className="w-full h-[250px] overflow-y-auto">
        {jobApplied?.map((appliedJob) => (
  <div
    key={appliedJob._id}
    className="flex justify-between items-center shadow-sm px-3 py-3 my-1"
  >
    {appliedJob.jobId ? (
      <>
      <div>{appliedJob.jobId.title}</div>
        <div>{appliedJob.status}</div>
        <button onClick={()=>handleDeleteAppli(appliedJob._id)} className="bg-red-500 rounded-full px-2 py-1.5 text-white">
          Cancel application
        </button>
      </>
    ) : (
      <div className="flex justify-between w-full">
      <div className="text-gray-500 italic">Job deleted</div>
      <button onClick={()=>handleDeleteAppli(appliedJob._id)} className="bg-red-500 rounded-full px-2 py-1.5 text-white">
          Cancel application
        </button>
      </div>
    )}
  </div>
))}

        </div>
      </div>
      </div>
      <div className="bg-white shadow-md rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-700">Available Jobs</h2>

          <input
            type="text"
            placeholder="Search by job or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mt-3 md:mt-0 border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none w-full md:w-72"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Location</th>
                <th className="py-3 px-4 text-left">Pay</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <tr key={job._id} className="border-t hover:bg-gray-50">
                    <td className="py-3 px-4">{job.title}</td>
                    <td className="py-3 px-4">{job.city}</td>
                    <td className="py-3 px-4">{job.payRate}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-sm ${
                          job.status === "open"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                   <button
                    disabled={job.status !== "open"}
                    onClick={() => handleOpen(job)} 
    className={`px-3 py-1 rounded-xl text-white ${
    job.status === "open"
      ? "bg-blue-600 hover:bg-blue-700"
      : "bg-gray-400 cursor-not-allowed"
  }`}
>
  {job.status === "open" ? "View Details" : "Closed"}
</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No jobs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && selectedJob && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full relative">
      <button
        onClick={handleClose}
        className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl"
      >
        &times;
      </button>

      <h2 className="text-2xl font-semibold mb-2 text-gray-800">
        {selectedJob.title}
      </h2>
      <p className="text-gray-600 mb-2">
        <strong>Category:</strong> {selectedJob.category}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>City:</strong> {selectedJob.city}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>Pay Rate:</strong> ${selectedJob.payRate}/hr
      </p>
      <p className="text-gray-600 mb-4">
        <strong>Description:</strong> {selectedJob.description}
      </p>

    <button
  onClick={handleApplyJob}
  disabled={already}
  className={`w-full mt-3 py-2 rounded-xl text-white ${
    already
      ? 'bg-gray-400 cursor-not-allowed'
      : 'bg-green-600 hover:bg-green-700'
  }`}
>
  {already ? 'Already Applied' : 'Apply Now'}
</button>
    </div>
  </div>
)}
    </div>
  );
}
