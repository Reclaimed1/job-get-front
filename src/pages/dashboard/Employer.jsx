import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as userService from "../../services/uploadImage.service";
import { p } from "motion/react-client";
export default function Employer(){
    const [file,setFile]=useState(null);
    const [userName,setUserName]=useState('');
    const [email,setEmail]=useState('');
    const [number,setNumber]=useState('');
    const [showImage, setShowImage]=useState(true);
    const [image, setImage]=useState(null);
    const [userId, setUserId]=useState("");
    const [jobType, setJobType]=useState("");
    const [postJob, setPostedJob]=useState([]);
    const navigate=useNavigate();

    useEffect(()=>{
        const user=JSON.parse(localStorage.getItem("user"));
        const token = localStorage.getItem("token");
            if (!token) {
        window.location.href = "/login";
            }
            if (user.role!=="employer"){
                alert("only employers are allowed");
                window.location.href = "/login";
            }
             
    const fetchData=async()=>{
    const userDetails=await userService.getUserInfo(user.id);
    setPostedJob(await userService.getPostedJob(user.id));
    setUserId(userDetails.data._id);
    setUserName(userDetails.data.name);
    setEmail(userDetails.data.email);
    setNumber(userDetails.data.phone);
    setImage(userDetails.data.profileImage);
     if(userDetails.data.profileImage===""){
        setShowImage(false);
        }
    }
         fetchData();
    },[])
const handleLogout=()=>{
    userService.handleLogout();
}
    const handleFileChange=(e)=>{
    setFile(e.target.files[0]);
}
const handleUpdateImage=async()=>{
try {
    const userId=userId;
    const data = await userService.uploadImage({ id: userId, file });
      alert("Upload successful!");
      userService.handleLogout();
} catch (error) {
    console.log(error);
    alert("Image upload failed");
}
}
const handleJobType=(e)=>{
    setJobType(e.target.value);
}
const handleDeleteJob=async(jobId)=>{
try {
   const deleetdJob=await userService.deleteJob(jobId);
   window.location.reload();
    alert(deleetdJob.message);
} catch (error) {
    alert (error);
}
}
const jobDetails=(job)=>{
    navigate("/dashboard/jobdetails",{state:job});
}
const handleJob=async(e)=>{
    e.preventDefault();
    const jobData={
        employerId:userId,
        title:e.target.jobTitle.value,
        description:e.target.description.value,
        category:e.target.category.value,
        city:e.target.city.value,
        payRate:e.target.payRate.value,
        jobType:jobType,
    }
    try {
        const jobres=await userService.handleJob(jobData);
        alert("jobCreated Successfully");
        window.location.reload();
    } catch (error) {
        console.log(error);
    }
}
    return(
        <div className="min-h-screen bg-gray-100 p-8 px-18">
            <h1 className="text-3xl font-semibold text-gray-800 mb-6">Welcome, {userName}</h1>
      <div className="flex justify-between ">
      <div className="bg-white shadow-md rounded-2xl p-6 mb-20 w-[500px]">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Your Profile</h2>
        <div className={`${showImage?'hidden':'block'}`}>
            <input type="file" onChange={handleFileChange}/>
            <button onClick={handleUpdateImage} className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Update Profile Image</button>
        </div>
        <img className={`${showImage?'block':'hidden'} w-[100px] h-[100px] rounded-full`} src={image} alt="" />
        <div className="space-y-3 text-gray-600 mt-5">
          <p><strong>Email:</strong> {email}</p>
          <p><strong>phone Number:</strong> {number}</p>
          <p><strong>Rating:</strong> ⭐4.8</p>
        </div>
        <div className="h-[100px]">
        <p><strong></strong></p>
        </div>
        <div className="flex items-center justify-between w-full">
        <button className="py-1.5 px-4 bg-green-500 rounded-md text-white">Edit profile</button>
        <button onClick={handleLogout} className="py-1.5 px-4 bg-red-500 rounded-md text-white">Log Out</button>
      </div>
      </div>
      <div className="w-[800px] bg-white rounded-2xl shadow-md p-6">
        <h1 className="dancing-script-semi-bold text-[25px]/[100%]">Add a Job</h1>
        <form onSubmit={handleJob} className="my-4 space-y-3">
            <input required name="jobTitle" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500" type="text" placeholder="Job title"  />
            <input required name="category" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500" type="text" placeholder="category"/>
            <input required name="city" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500" type="text" placeholder="city" />
            <input required name="payRate" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" type="number" placeholder="payRate/hr"/>
            <div className="flex space-x-1 items-center">
                <p className="font-[700] text-[17px]">Job Type:</p>
            <span className="flex items-center space-x-1"><label>Full-time</label><input type="radio" name="jobType" value="full-time" className="w-[20px] h-[20px] p-2" checked={jobType === "full-time"} onChange={handleJobType} /></span>
            <span className="flex items-center space-x-1"><label>Part-time</label><input type="radio" name="jobType" value="part-time" className="w-[20px] h-[20px] p-2" checked={jobType === "part-time"} onChange={handleJobType} /></span>
            </div>
            <textarea required name="description" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="description" id=""></textarea>
        <button type="submit" className="w-full bg-[#73C8D2] text-white py-3 rounded-lg font-semibold hover:bg-indigo-400 transition-all duration-300">Submit</button>
        </form>
      </div>
      </div>
      <table className="w-full">
        <thead>
        <tr className="text-left bg-gray-300 h-15">
            <th>Title</th>
            <th>Category</th>
            <th>Job Type</th>
            <th>Pay Rate</th>
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
        {postJob?.map((job)=>(
            <tr key={job._id} className="shadow-xl rounded-xl hover:bg-gray-50 h-15">
                <td className="text-[19px] font-[450] px-2">{job.title}</td>
                <td className="text-[16px]">{job.category}</td>
                <td className="text-[16px]">{job.jobType}</td>
                <td className="text-[16px]">{job.payRate} $</td>
                <td className="space-x-3">
                    <button onClick={() => handleDeleteJob(job._id)} className="text-white bg-red-500 py-1.5 px-4 rounded-xl hover:bg-red-700">Delete</button>
                    <button onClick={()=>jobDetails(job)} className="bg-green-500 py-1.5 px-4 rounded-xl hover:bg-green-300">View Applicants</button>
                </td>
            </tr>
        ))}
        </tbody>
        </table>
        </div>
    )
}