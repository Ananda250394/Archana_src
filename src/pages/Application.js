import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { applyForJob, getCurrentUserId, isAuthenticated } from '../api/api';
import './Application.css';

function ApplicationForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const jobTitle = location.state?.jobTitle || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    position: jobTitle,
    resume: null,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resume') {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Check if user is logged in
    if (!isAuthenticated()) {
      alert('Please login first to apply');
      navigate('/login');
      return;
    }

    try {
      // For now, we'll store application in local storage
      // In production, you'd send this to your backend
      const applicationData = {
        ...formData,
        userId: getCurrentUserId(),
        appliedAt: new Date().toISOString()
      };
      
      // Save to localStorage (temporary)
      const applications = JSON.parse(localStorage.getItem('applications') || '[]');
      applications.push(applicationData);
      localStorage.setItem('applications', JSON.stringify(applications));

      setMessage('Application submitted successfully!');
      alert(`Application Submitted for ${formData.fullName}`);
      
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        position: '',
        resume: null,
      });

      setTimeout(() => navigate('/job'), 2000);
    } catch (error) {
      setMessage('Failed to submit application: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="application-form-container">
        <h2>APPLICATION FORM</h2>
        
        {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}

        <form onSubmit={handleSubmit} className="application-form">
          <label>
            Full Name:
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
          </label>

          <label>
            Email:
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Phone Number:
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </label>

          <label>
            Address:
            <input type="text" name="address" value={formData.address} onChange={handleChange} required />
          </label>

          <label>
            Position Applying For:
            <input type="text" name="position" value={formData.position} onChange={handleChange} required />
          </label>

          <label>
            Upload Resume:
            <input type="file" name="resume" accept=".pdf,.doc,.docx" onChange={handleChange} required />
          </label>

          <div className="button-group" style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
            
            <button 
              type="button" 
              className="back-btn" 
              onClick={() => navigate('/job')}
            >
              Back to Job Portal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;