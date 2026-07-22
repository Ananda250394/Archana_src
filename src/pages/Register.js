import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/api';
import './Register.css';

const Register = () => {
  const [role, setRole] = useState('jobseeker');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    schoolCollege: '',
    skill: '',
    companyName: '',
    companyPosition: '',
    companyAddress: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match!');
      setLoading(false);
      return;
    }

    // Prepare data for API
    const userData = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      role: role === 'admin' ? 'ADMIN' : 'JOB_SEEKER'
    };

    // Add role-specific fields
    if (role === 'jobseeker') {
      userData.schoolCollege = formData.schoolCollege;
      userData.skill = formData.skill;
    } else {
      userData.companyName = formData.companyName;
      userData.companyPosition = formData.companyPosition;
      userData.companyAddress = formData.companyAddress;
    }

    try {
      const result = await registerUser(userData);
      setMessage('Registration successful! Please login.');
      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        schoolCollege: '',
        skill: '',
        companyName: '',
        companyPosition: '',
        companyAddress: ''
      });
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="form-box">
        <h2>Register as {role === 'admin' ? 'Admin' : 'Jobseeker'}</h2>
        
        {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}
        
        <div className="toggle-buttons">
          <button 
            className={role === 'jobseeker' ? 'active' : ''} 
            onClick={() => setRole('jobseeker')}
          >
            Jobseeker
          </button>
          <button 
            className={role === 'admin' ? 'active' : ''} 
            onClick={() => setRole('admin')}
          >
            Admin (Company)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          {/* Common fields for both */}
          <input 
            type="text" 
            name="fullName"
            placeholder="Full Name" 
            value={formData.fullName}
            onChange={handleChange}
            required 
          />
          
          <input 
            type="email" 
            name="email"
            placeholder="Email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          
          <input 
            type="password" 
            name="password"
            placeholder="Password" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
          
          <input 
            type="password" 
            name="confirmPassword"
            placeholder="Confirm Password" 
            value={formData.confirmPassword}
            onChange={handleChange}
            required 
          />

          {role === 'jobseeker' ? (
            <>
              <input 
                type="text" 
                name="schoolCollege"
                placeholder="School/College Name" 
                value={formData.schoolCollege}
                onChange={handleChange}
                required 
              />
              <textarea 
                name="skill"
                placeholder="Skills (e.g., Java, Spring Boot, React)"
                value={formData.skill}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <input 
                type="text" 
                name="companyName"
                placeholder="Company Name" 
                value={formData.companyName}
                onChange={handleChange}
                required 
              />
              <input 
                type="text" 
                name="companyPosition"
                placeholder="Your Position" 
                value={formData.companyPosition}
                onChange={handleChange}
                required 
              />
              <textarea 
                name="companyAddress"
                placeholder="Company Address"
                value={formData.companyAddress}
                onChange={handleChange}
                required 
              />
            </>
          )}
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;