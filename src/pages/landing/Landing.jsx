import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {useState,useEffect} from 'react';
import { gettAllWorkers } from "../../services/uploadImage.service";
export default function App() {
  const [workers,setWorkers]=useState([]);
  useEffect(()=>{
    console.log(workers);
  },[workers])
useEffect(()=>{
  const fetchData=async()=>{
    const worker=await gettAllWorkers();
    setWorkers(worker);
    console.log(workers);
  }
  fetchData();
},[])
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-md fixed w-full z-50">
        <h1 className="text-2xl font-bold text-indigo-600">JobGet</h1>
        <ul className="hidden md:flex space-x-8">
          <li><a href="#categories" className="hover:text-indigo-600">Find Work</a></li>
          <li><a href="#how" className="hover:text-indigo-600">How It Works</a></li>
          <li><a href="#talent" className="hover:text-indigo-600">Top Talent</a></li>
        </ul>
        <div className="space-x-3">
          <Link to='/login' className="text-indigo-600 font-semibold">Log In</Link>
          <Link to='/register' className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Sign Up
          </Link>
        </div>
      </nav>
      <section className="flex flex-col md:flex-row items-center justify-between px-8 space-x-2 pt-32 pb-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Hire the best <span className="text-indigo-600">freelancers</span><br />
            for your next project
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Connect with skilled professionals around the world and get your job done
            faster — all in one secure platform.
          </p>
          
        </motion.div>

        <motion.img
          src="https://images.unsplash.com/photo-1598257006626-48b0c252070d?auto=format&fit=crop&w=700&q=80"
          alt="freelancer"
          className="md:w-1/2 mt-10 md:mt-0 rounded-2xl shadow-lg"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>
      <section id="categories" className="bg-white py-20 px-8">
        <h3 className="text-3xl font-bold text-center mb-12">Explore Popular Categories</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            { title: "Web Development", icon: "💻" },
            { title: "Graphic Design", icon: "🎨" },
            { title: "Content Writing", icon: "✍️" },
            { title: "Digital Marketing", icon: "📈" },
            { title: "Video Editing", icon: "🎥" },
            { title: "Mobile App Dev", icon: "📱" },
            { title: "Virtual Assistant", icon: "🧑‍💼" },
            { title: "SEO Optimization", icon: "🔍" },
          ].map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h4 className="text-lg font-semibold">{cat.title}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="how" className="py-20 px-8 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            {
              step: "1",
              title: "Post a Job",
              desc: "Describe your project and post it for free. Freelancers start bidding within minutes.",
            },
            {
              step: "2",
              title: "Choose Talent",
              desc: "Review proposals, profiles, and ratings to find the perfect freelancer.",
            },
            {
              step: "3",
              title: "Get Work Done",
              desc: "Collaborate securely and get your work done.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-md text-center"
            >
              <div className="text-3xl font-bold text-indigo-600 mb-3">
                {item.step}
              </div>
              <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TOP TALENT */}
      <section id="talent" className="py-20 px-8 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">Top Freelancers</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {workers?.slice(0,4).map((n) => (
            <motion.div
              key={n._id}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-50 p-6 rounded-2xl shadow text-center"
            >
              <img className="px-[70px] py-[70px] rounded-full mx-auto bg-gray-200" src={n.profileImage} alt="image" />
              <div className="text-[26px] font-[700]">{n.name}</div>
             <div>{n.email}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 bg-indigo-600 text-center text-white">
        <h3 className="text-3xl font-bold mb-4">Ready to start your journey?</h3>
        <p className="text-lg mb-6">
          Join thousands of freelancers and clients on WorkConnect today.
        </p>
        <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        © {new Date().getFullYear()} Jobget. All rights reserved.
      </footer>
    </div>
  );
}
