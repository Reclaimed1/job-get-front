import * as motion from 'motion/react-client'
import React from 'react'
import {Link} from 'react-router-dom'
import { login } from '../../services/auth.service'
import { useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react'
export default function Login(){
    const [errorMessage, setErrorMessage] = useState('');
        const navigate=useNavigate();
        const handleSubmit=async (e)=>{
            e.preventDefault();
            const credentials={
                email:e.target.email.value,
                password:e.target.password.value,
            }
            try {
                const res=await login(credentials);
                localStorage.setItem("user",JSON.stringify({
                    id:res.user._id,
                    role:res.user.role
                }));
                localStorage.setItem("token",res.token);
                if(res.user.role==="employer"){
                    navigate("/dashboard/employer");
                }else if(res.user.role==="worker"){
                    navigate("/dashboard/worker");
                }
            } catch (error) {
                setErrorMessage(error.error);
            }
            }
    return(
        <div className='py-2 px-2'>
             <Link className='flex items-center text-indigo-600 hover:text-indigo-400' to="/"><svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-big-left-icon lucide-arrow-big-left"><path d="M13 9a1 1 0 0 1-1-1V5.061a1 1 0 0 0-1.811-.75l-6.835 6.836a1.207 1.207 0 0 0 0 1.707l6.835 6.835a1 1 0 0 0 1.811-.75V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"/></svg>Go Back</Link>
            <div className='flex justify-center items-center w-full h-screen'>
            <motion.div initial={{ x: "100%", opacity: 0 }}  
                    animate={{ x: 0, opacity: 1 }}          
                    transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1], }} 
                    className="w-[400px] z-1 relative min-h-[400px] bg-indigo-600 text-white flex items-center justify-center shadow-xl rounded-md">
            <div className="w-full h-[50px] bg-white absolute top-0 z-2 skew-y-12 "></div>
            <div className='flex items-center justify-center flex-col px-2'>
                <h1 className='dancing-script-bold font-[900] text-[28px]'>Login</h1>
                <p className='dancing-script-normal'>Welcome back, please input your credentials</p>
                <form className='space-y-4 my-5' onSubmit={handleSubmit}>
                    <input type="email" required name="email" placeholder="Email" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
                    <input type="password" required name="password" placeholder="Password" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"/>
                   <p className='font-italic text-red-500'>{errorMessage}</p>
                    <button className="w-full bg-[#73C8D2] text-white py-3 rounded-lg font-semibold hover:bg-indigo-400 transition-all duration-300" type='submit'>Login</button>
                </form>
                <p>if you do not have an account <Link to="/register" className="text-green-600 hover:underline">Register</Link></p>
            </div>
            </motion.div>
            </div>
        </div>
    )
}