import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { applyForJob, getCurrentUserId, isAuthenticated } from '../api/api';
import './Application.css';

function ApplicationForm() {
    const navigate = useNavigate();
    const location = useLocation();

    // Get job details from previous page
    const jobTitle = location.state?.jobTitle || '';
    const jobId = location.state?.jobId || '';
    const companyName = location.state?.companyName || '';

    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        position: jobTitle,
        additionalInfo: '',
        resumeUrl: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setMessageType('');

        if (!isAuthenticated()) {
            setMessage('❌ Please login first to apply');
            setMessageType('error');
            setLoading(false);
            return;
        }

        try {
            const userId = getCurrentUserId();
            
            // Send all form data to backend
            const result = await applyForJob(jobId, userId, formData);
            
            setMessage('✅ Application submitted successfully!');
            setMessageType('success');
            
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                address: '',
                position: '',
                additionalInfo: '',
                resumeUrl: ''
            });

            setTimeout(() => navigate('/job'), 2000);

        } catch (error) {
            setMessage('❌ ' + (error.message || 'Failed to submit application'));
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="application-container">
            <div className="application-form-wrapper">
                <h2>📝 Application Form</h2>
                <p className="subtitle">Apply for: <strong>{jobTitle}</strong> at <strong>{companyName}</strong></p>

                {message && (
                    <div className={`message ${messageType}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="application-form">
                    <div className="form-section">
                        <h3>Personal Information</h3>
                        
                        <div className="form-group">
                            <label>Full Name *</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address *</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Address *</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Enter your address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Job Information</h3>

                        <div className="form-group">
                            <label>Position Applying For *</label>
                            <input
                                type="text"
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                required
                                disabled
                            />
                            <small className="hint">Auto-filled from job listing</small>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Additional Information</h3>

                        <div className="form-group">
                            <label>Resume URL (Optional)</label>
                            <input
                                type="text"
                                name="resumeUrl"
                                placeholder="Link to your resume (Google Drive, Dropbox, etc.)"
                                value={formData.resumeUrl}
                                onChange={handleChange}
                            />
                            <small className="hint">Upload your resume to Google Drive or Dropbox and paste the link here</small>
                        </div>

                        <div className="form-group">
                            <label>Additional Information</label>
                            <textarea
                                name="additionalInfo"
                                placeholder="Any additional information you'd like to share..."
                                value={formData.additionalInfo}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : '✅ Submit Application'}
                        </button>
                        
                        <button 
                            type="button" 
                            className="back-btn"
                            onClick={() => navigate('/job')}
                        >
                            ← Back to Jobs
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ApplicationForm;