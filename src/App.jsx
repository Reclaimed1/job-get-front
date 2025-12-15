import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import React from 'react';
import Register from './pages/authentication/Register';
import Landing from './pages/landing/Landing';
import Login from './pages/authentication/Login';
import Employer from './pages/dashboard/Employer';
import Worker from './pages/dashboard/Worker';
import Jobdetails from './pages/dashboard/Jobdetails';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/employer" element={<Employer />} />
        <Route path="/dashboard/worker" element={<Worker />} />
        <Route path="/dashboard/jobdetails" element={<Jobdetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
