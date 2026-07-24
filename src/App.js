import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Job from './pages/Job';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Application from './pages/Application';
import RecruiterDashboard from './pages/RecruiterDashboard';
import MyApplications from './pages/MyApplications'; // ✅ ADD THIS
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/job" element={<Job />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/application" element={<Application />} />
                    <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
                    <Route path="/my-applications" element={<MyApplications />} /> {/* ✅ ADD THIS */}
                </Routes>
            </div>
        </Router>
    );
}

export default App;