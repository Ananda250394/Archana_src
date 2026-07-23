import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    createJob, 
    getAllJobs, 
    getCurrentUser, 
    getCurrentUserId, 
    logoutUser,
    isAdmin,
    getApplicationsForAdmin,
    updateApplicationStatus
} from '../api/api';
import './RecruiterDashboard.css';

function RecruiterDashboard() {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [activeTab, setActiveTab] = useState('jobs'); // 'jobs' or 'applications'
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
        fetchData();
    }, []);

    // Fetch both jobs and applications
    const fetchData = async () => {
        try {
            setLoading(true);
            
            // Fetch jobs
            const jobsData = await getAllJobs();
            setJobs(Array.isArray(jobsData) ? jobsData : []);
            
            // Fetch applications
            const appsData = await getApplicationsForAdmin(userId);
            setApplications(appsData);
            
        } catch (error) {
            setMessage('Failed to load data');
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    // Fetch jobs only (for refresh after creating)
    const fetchJobs = async () => {
        try {
            const data = await getAllJobs();
            setJobs(Array.isArray(data) ? data : []);
        } catch (error) {
            setMessage('Failed to load jobs');
            setMessageType('error');
        }
    };

    // Handle create job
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
            await fetchData(); // Refresh applications too
            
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

    // Handle update application status
    const handleUpdateStatus = async (applicationId, newStatus) => {
        try {
            await updateApplicationStatus(applicationId, newStatus, userId);
            setMessage('✅ Application status updated!');
            setMessageType('success');
            fetchData(); // Refresh data
            
            setTimeout(() => {
                setMessage('');
                setMessageType('');
            }, 3000);
            
        } catch (error) {
            setMessage('❌ ' + error.message);
            setMessageType('error');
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

    // Get all applications from all jobs
    const allApplications = applications.jobApplications?.flatMap(
        item => item.applications.map(app => ({ 
            ...app, 
            jobTitle: item.job.jobTitle, 
            companyName: item.job.companyName,
            jobId: item.job.id
        }))
    ) || [];

    // Get status color
    const getStatusColor = (status) => {
        const colors = {
            'PENDING': '#ff9800',
            'REVIEWED': '#2196f3',
            'SHORTLISTED': '#4caf50',
            'REJECTED': '#f44336',
            'ACCEPTED': '#00c853'
        };
        return colors[status] || '#757575';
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
                <p><strong>Total Applications:</strong> {applications.totalApplications || 0}</p>
            </div>

            {/* Message */}
            {message && (
                <div className={`message ${messageType}`}>
                    {message}
                </div>
            )}

            {/* Tabs */}
            <div className="tabs-container">
                <button 
                    className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
                    onClick={() => setActiveTab('jobs')}
                >
                    📋 My Jobs ({jobs.length})
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
                    onClick={() => setActiveTab('applications')}
                >
                    👥 Applications ({allApplications.length})
                </button>
            </div>

            {/* ============================================================ */}
            {/* TAB 1: JOBS */}
            {/* ============================================================ */}
            {activeTab === 'jobs' && (
                <>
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
                                {jobs.map((job) => {
                                    // Count applications for this job
                                    const jobApps = applications.jobApplications?.find(
                                        item => item.job.id === job.id
                                    );
                                    const appCount = jobApps?.applicationCount || 0;
                                    
                                    return (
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
                                            <hr className="job-divider" />
                                            <p className="application-count">
                                                📥 <strong>{appCount}</strong> applications received
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* ============================================================ */}
            {/* TAB 2: APPLICATIONS */}
            {/* ============================================================ */}
            {activeTab === 'applications' && (
                <div className="applications-section">
                    <h2>👥 All Applications</h2>
                    
                    {allApplications.length === 0 ? (
                        <div className="no-applications">
                            <p>No applications received yet.</p>
                            <p>Share your job postings to start receiving applications!</p>
                        </div>
                    ) : (
                        <div className="applications-table-wrapper">
                            <table className="applications-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Applicant</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Job</th>
                                        <th>Applied Date</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {allApplications.map((app, index) => (
                                        <tr key={app.id}>
                                            <td>{index + 1}</td>
                                            <td><strong>{app.fullName}</strong></td>
                                            <td>{app.email}</td>
                                            <td>{app.phone}</td>
                                            <td>{app.jobTitle}</td>
                                            <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                                            <td>
                                                <span 
                                                    className="status-badge"
                                                    style={{ 
                                                        backgroundColor: getStatusColor(app.status),
                                                        color: '#fff',
                                                        padding: '4px 12px',
                                                        borderRadius: '20px',
                                                        fontSize: '12px',
                                                        fontWeight: 'bold',
                                                        textTransform: 'uppercase'
                                                    }}
                                                >
                                                    {app.status}
                                                </span>
                                            </td>
                                            <td>
                                                <select 
                                                    value={app.status}
                                                    onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                                                    className="status-select"
                                                >
                                                    <option value="PENDING">Pending</option>
                                                    <option value="REVIEWED">Reviewed</option>
                                                    <option value="SHORTLISTED">Shortlisted</option>
                                                    <option value="REJECTED">Rejected</option>
                                                    <option value="ACCEPTED">Accepted</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default RecruiterDashboard;