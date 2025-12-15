import * as motion from 'motion/react-client'
import React from 'react'
import {Link} from 'react-router-dom'
import { useState } from 'react'
import { register } from '../../services/auth.service'
import { useNavigate } from 'react-router-dom'
export default function Register(){
  const navigate=useNavigate();
    const [skills,setSkills]=useState([]);
    const [role, setRole] = useState("");
    const handleChange = (e) => {
    const value = e.target.value;
    setSkills((prev) =>
      prev.includes(value)
        ? prev.filter((skill) => skill !== value)
        : [...prev, value]
    );
  };
  const skillOptions = [
    "Web Designer",
    "Graphic Designer",
    "Content Writer",
    "Digital Marketer",
    "Video Editor",
  ];
   const handleRoleChange = (e) => {
    setRole(e.target.value);
    if (e.target.value !== "worker") {
      setSkills([]);
    }
  }
  const formattedSkills = skills.map(skill => ({ skillType: skill }));

    const handlesubmit=async(e)=>{
        e.preventDefault();
        const userData={
            name:e.target.name.value,
            email:e.target.email.value,
            role:role,
            password:e.target.password.value,
            phone:e.target.phone.value,
            city:e.target.city.value,
            country:e.target.country.value,
            skills:formattedSkills,
            bio:e.target.bio.value,
        }
        try {
            const res=await register(userData);
            console.log("Registration successful:",res);
            navigate('/login');
        } catch (error) {
            console.log(error);
            alert("Registration failed. Please try again.");
        }
    }
    return(
        <div className='py-2 px-2'>
            <Link className='flex items-center text-indigo-600 hover:text-indigo-400' to="/"><svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-big-left-icon lucide-arrow-big-left"><path d="M13 9a1 1 0 0 1-1-1V5.061a1 1 0 0 0-1.811-.75l-6.835 6.836a1.207 1.207 0 0 0 0 1.707l6.835 6.835a1 1 0 0 0 1.811-.75V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"/></svg>Go Back</Link>
            <div className='flex justify-center items-center w-full min-h-screen'>
  <motion.div initial={{ x: "-100%", opacity: 0 }}  
                    animate={{ x: 0, opacity: 1 }}          
                    transition={{ duration: 1.5, ease: [0.25, 0.2, 0.25, 1], }} 
                    className="w-[400px] z-1 relative min-h-[500px] bg-indigo-600 text-white flex items-center justify-center shadow-xl rounded-md">
            <div className="w-full h-[50px] bg-white absolute top-0 z-2 skew-y-8 "></div>
            <div className='text-center mt-12 my-6 px-5'>
            <h1 className='dancing-script-bold font-[900] text-[28px]'>Register</h1>
            <form onSubmit={handlesubmit} className='space-y-2'>
            <input type="text" required name="name" placeholder="Full Name" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
            <input type="email" required name="email" placeholder="Email" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
            <div className='flex space-x-2 font-semibolditems-center'> 
                <span>Role:</span>
                <span className='flex space-x-1 '><label htmlFor="">Worker</label><input  type="radio" name="role" value="worker"  checked={role === "worker"} onChange={handleRoleChange}/></span>
                <span className='flex space-x-1 '><label htmlFor="">Employer</label><input type="radio" name="role" value="employer" checked={role === "employer"} onChange={handleRoleChange}/></span>
            </div>
            <input type="password" required name="password" placeholder="Password" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
            <input type="number" required name="phone" placeholder="Phone Number" className=" w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"/>
            <input type="text" required name="city" placeholder="City" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
            <input type="text" required name="country" placeholder="Country" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
          <div className="text-white">
      <p className="font-semibold mb-2">Select Skills:</p>
         {role === "worker" && (
        <div className="text-white">
          <p className="font-semibold mb-2 text-black">Select Skills:</p>
          <div className="bg-indigo-400 p-3 rounded-md space-y-1">
            {skillOptions.map((skill) => (
              <label key={skill} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  value={skill}
                  checked={skills.includes(skill)}
                  onChange={handleChange}
                  className="accent-indigo-600"
                />
                {skill}
              </label>
            ))}
          </div>
        </div>
      )}
      {role === "employer" && (
        <div className="text-gray-400 opacity-50">
          <p className="font-semibold mb-2">Skills (disabled for employers)</p>
          <div className="bg-gray-200 p-3 rounded-md space-y-1">
            {skillOptions.map((skill) => (
              <label key={skill} className="flex items-center gap-2">
                <input type="checkbox" disabled className="accent-gray-400" />
                {skill}
              </label>
            ))}
          </div>
        </div>
      )}
      </div>
            <textarea className='bg-white text-black w-full px-2 py-1' name="bio" placeholder='Write your bio' id=""></textarea>
           <button
            type="submit"
            className="w-full bg-[#73C8D2] text-white py-3 rounded-lg font-semibold hover:bg-indigo-400 transition-all duration-300"
          >submit</button>
            </form>
            <p className="text-sm text-center mt-1 text-gray-300">
          Already have an account? <Link to="/login" className="text-green-600">Login</Link>
        </p>
            </div>
            </motion.div>
            </div>
          
        </div>
    )
}