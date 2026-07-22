import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    createJob, 
    getAllJobs, 
    getCurrentUser, 
    getCurrentUserId, 
    logoutUser,
    isAdmin 
} from '../api/api';
import './RecruiterDashboard.css';

function RecruiterDashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const user = getCurrentUser();
    const userId = getCurrentUserId();
    const navigate = useNavigate();

    const [jobData, setJobData] = useState({
        companyName: user?.companyName || '',
        jobTitle: '',
        location: '',
        experienceRequired: '',
        salaryRange: '',
        jobDescription: ''
    });

    useEffect(() => {
        // Check if user is admin
        if (!isAdmin()) {
            navigate('/login');
            return;
        }
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const data = await getAllJobs();
            setJobs(Array.isArray(data) ? data : []);
        } catch (error) {
            setMessage('Failed to load jobs');
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const result = await createJob(jobData, userId);
            setMessage('✅ Job created successfully!');
            setMessageType('success');
            setJobData({
                companyName: user?.companyName || '',
                jobTitle: '',
                location: '',
                experienceRequired: '',
                salaryRange: '',
                jobDescription: ''
            });
            await fetchJobs();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                setMessage('');
                setMessageType('');
            }, 5000);
            
        } catch (error) {
            setMessage('❌ ' + error.message);
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setJobData({
            ...jobData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    if (loading && jobs.length === 0) {
        return (
            <div className="loading-container">
                <div className="loading-spinner">⏳</div>
                Loading...
            </div>
        );
    }

    return (
        <div className="dashboard">
            {/* Header */}
            <div className="dashboard-header">
                <h1>👋 Welcome, {user?.fullName || 'Admin'}!</h1>
                <div className="user-info">
                    <span>{user?.email}</span>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
            </div>

            {/* User Info Card */}
            <div className="user-info-card">
                <p><strong>Company:</strong> {user?.companyName || 'Not set'}</p>
                <p><strong>Position:</strong> {user?.companyPosition || 'Not set'}</p>
                <p><strong>Email:</strong> {user?.email}</p>
            </div>

            {/* Message */}
            {message && (
                <div className={`message ${messageType}`}>
                    {message}
                </div>
            )}

            {/* Create Job Section */}
            <div className="create-job-section">
                <h2>📝 Create New Job</h2>
                <form onSubmit={handleCreateJob} className="job-form">
                    <input
                        type="text"
                        name="companyName"
                        placeholder="Company Name"
                        value={jobData.companyName}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="jobTitle"
                        placeholder="Job Title"
                        value={jobData.jobTitle}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        value={jobData.location}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="experienceRequired"
                        placeholder="Experience Required (e.g., 3-5 years)"
                        value={jobData.experienceRequired}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="salaryRange"
                        placeholder="Salary Range (e.g., $80,000 - $100,000)"
                        value={jobData.salaryRange}
                        onChange={handleChange}
                        required
                    />
                    <textarea
                        name="jobDescription"
                        placeholder="Job Description"
                        value={jobData.jobDescription}
                        onChange={handleChange}
                        className="full-width"
                        required
                    />
                    <button type="submit" className="create-btn" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Job'}
                    </button>
                </form>
            </div>

            {/* Jobs List */}
            <div className="jobs-list-section">
                <h2>📋 Your Job Postings</h2>
                {jobs.length === 0 ? (
                    <div className="no-jobs">
                        <p>No jobs created yet. Create your first job above!</p>
                    </div>
                ) : (
                    <div className="jobs-grid">
                        {jobs.map((job) => (
                            <div key={job.id} className="job-card">
                                <h3 className="job-title">{job.jobTitle || 'Untitled'}</h3>
                                <span className="company-name">{job.companyName || 'Company'}</span>
                                <hr className="job-divider" />
                                <p><strong>Location:</strong> {job.location || 'Not specified'}</p>
                                <p><strong>Experience:</strong> {job.experienceRequired || 'Not specified'}</p>
                                <p><strong>Salary:</strong> {job.salaryRange || 'Not specified'}</p>
                                <hr className="job-divider" />
                                <p className="job-description">
                                    <strong>Description:</strong> {job.jobDescription || 'No description'}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecruiterDashboard;