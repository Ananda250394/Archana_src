import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Components
import Navbar from './components/Navbar';

// Import Pages
import Home from './pages/Home';
import Job from './pages/job';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/contact';
import About from './pages/About';
import Application from './pages/Application';
import RecruiterDashboard from './pages/RecruiterDashboard';

// Import CSS
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar - Shows on all pages */}
        <Navbar />
        
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/job" element={<Job />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/application" element={<Application />} />
          <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;