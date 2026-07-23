import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllJobs } from '../api/api';
import './job.css';

function Job() {
    const [jobs, setJobs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const data = await getAllJobs();
            setJobs(data);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        }
    };

    const handleApply = (job) => {
        // Navigate to application form with job details
        navigate('/application', { 
            state: { 
                jobTitle: job.jobTitle,
                jobId: job.id,
                companyName: job.companyName
            } 
        });
    };

    return (
        <div className="job-container">
            <h1>Available Jobs</h1>
            <div className="jobs-grid">
                {jobs.map((job) => (
                    <div key={job.id} className="job-card">
                        <h3>{job.jobTitle}</h3>
                        <p>Company: {job.companyName}</p>
                        <p>Location: {job.location}</p>
                        <p>Experience: {job.experienceRequired}</p>
                        <p>Salary: {job.salaryRange}</p>
                        <button 
                            className="apply-btn"
                            onClick={() => handleApply(job)}
                        >
                            Apply Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Job;