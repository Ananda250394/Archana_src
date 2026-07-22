import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    getAllJobs, 
    applyForJob, 
    getCurrentUser, 
    getCurrentUserId, 
    isAuthenticated, 
    isJobSeeker 
} from '../api/api';
import './job.css';

function Job() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [applyingJobId, setApplyingJobId] = useState(null);
    const navigate = useNavigate();
    const user = getCurrentUser();
    const userId = getCurrentUserId();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await getAllJobs();
            console.log('Jobs fetched:', data); // Debug log
            if (Array.isArray(data)) {
                setJobs(data);
            } else {
                setError('Invalid data format received');
                setJobs([]);
            }
        } catch (error) {
            console.error('Error fetching jobs:', error);
            setError('Failed to load jobs. Please try again.');
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        if (!isAuthenticated()) {
            alert('Please login first to apply for jobs');
            navigate('/login');
            return;
        }

        if (!isJobSeeker()) {
            alert('Only job seekers can apply for jobs!');
            return;
        }

        if (!userId) {
            alert('User ID not found. Please login again.');
            navigate('/login');
            return;
        }

        setApplyingJobId(jobId);
        setMessage('');

        try {
            const result = await applyForJob(jobId, userId);
            console.log('Application result:', result); // Debug log
            setMessage('✅ Application submitted successfully!');
            alert('Application submitted successfully!');
            setTimeout(() => setMessage(''), 5000);
        } catch (error) {
            const errorMsg = error.message || 'Failed to apply for job';
            setMessage('❌ ' + errorMsg);
            alert('Failed to apply: ' + errorMsg);
        } finally {
            setApplyingJobId(null);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner">⏳</div>
                Loading jobs...
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>❌ Error Loading Jobs</h2>
                <p className="error-message">{error}</p>
                <button onClick={fetchJobs} className="retry-btn">Retry</button>
            </div>
        );
    }

    if (jobs.length === 0) {
        return (
            <div className="no-jobs-container">
                <h2>📭 No Jobs Available</h2>
                <p>There are currently no job postings. Please check back later.</p>
                <button onClick={fetchJobs} className="retry-btn">Refresh</button>
            </div>
        );
    }

    console.log('Rendering jobs:', jobs.length); // Debug log

    return (
        <div className="job-container">
            <h1 className="page-title">Available Jobs</h1>
            
            {message && (
                <div className={message.includes('✅') ? 'success-message' : 'error-message'}>
                    {message}
                </div>
            )}
            
            <div className="jobs-grid">
                {jobs.map((job, index) => (
                    <div key={job.id} className="job-card">
                        <div className="job-header">
                            <h3 className="job-title">{job.jobTitle || 'Untitled Position'}</h3>
                            <span className="company-name">{job.companyName || 'Company Name'}</span>
                        </div>
                        
                        <div className="job-details">
                            <div className="detail-row">
                                <span className="label">Location:</span>
                                <span className="value">{job.location || 'Not specified'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label">Experience:</span>
                                <span className="value">{job.experienceRequired || 'Not specified'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label">Salary:</span>
                                <span className="value">{job.salaryRange || 'Not specified'}</span>
                            </div>
                        </div>
                        
                        <div className="job-description">
                            <span className="label">Description:</span>
                            {job.jobDescription || 'No description available'}
                        </div>
                        
                        <button 
                            className="apply-btn" 
                            onClick={() => handleApply(job.id)}
                            disabled={applyingJobId === job.id}
                        >
                            {applyingJobId === job.id ? 'Applying...' : 'Apply Now'}
                        </button>
                    </div>
                ))}
            </div>
            
            {isAuthenticated() && (
                <div className="user-info-footer">
                    <p>
                        Logged in as: <strong>{user?.fullName}</strong> ({user?.role})
                    </p>
                    {isJobSeeker() ? (
                        <p>✅ You can apply for jobs!</p>
                    ) : (
                        <p>⚠️ Only job seekers can apply for jobs.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Job;