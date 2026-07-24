import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyApplications, getCurrentUser, getCurrentUserId, isAuthenticated } from '../api/api';
import './MyApplications.css';

function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const user = getCurrentUser();
    const userId = getCurrentUserId();
    const navigate = useNavigate();

    // Load applications when page loads
    useEffect(() => {
        // Check if user is logged in
        if (!isAuthenticated()) {
            navigate('/login');
            return;
        }
        fetchApplications();
    }, []);

    // FETCH applications from database
    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError('');
            
            console.log('Fetching applications for user ID:', userId);
            
            const data = await getMyApplications(userId);
            
            console.log('Applications data received:', data);
            
            // Check if data is an array
            if (Array.isArray(data)) {
                setApplications(data);
                if (data.length === 0) {
                    setMessage('You haven\'t applied for any jobs yet.');
                    setMessageType('info');
                }
            } else {
                setError('Invalid data format received');
                setApplications([]);
            }
        } catch (error) {
            console.error('Error fetching applications:', error);
            setError(error.message || 'Failed to load your applications');
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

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

    // Get status icon
    const getStatusIcon = (status) => {
        const icons = {
            'PENDING': '⏳',
            'REVIEWED': '📋',
            'SHORTLISTED': '⭐',
            'REJECTED': '❌',
            'ACCEPTED': '🎉'
        };
        return icons[status] || '📌';
    };

    // Show loading state
    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner">⏳</div>
                Loading your applications...
            </div>
        );
    }

    // Show error state
    if (error) {
        return (
            <div className="error-container">
                <h2>❌ Error</h2>
                <p>{error}</p>
                <button onClick={fetchApplications} className="retry-btn">
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="my-applications-container">
            {/* HEADER */}
            <div className="my-applications-header">
                <h1>📋 My Applications</h1>
                <p className="subtitle">Track the status of all your job applications</p>
                <p style={{ fontSize: '14px', color: '#888' }}>
                    User ID: {userId} | Total Applications: {applications.length}
                </p>
            </div>

            {/* Show message if any */}
            {message && (
                <div className={`message ${messageType}`}>
                    {message}
                </div>
            )}

            {/* ============================================ */}
            {/* CASE 1: NO APPLICATIONS YET */}
            {/* ============================================ */}
            {applications.length === 0 ? (
                <div className="no-applications">
                    <div className="no-applications-icon">📭</div>
                    <h2>No Applications Yet</h2>
                    <p>You haven't applied for any jobs yet.</p>
                    <button 
                        className="browse-jobs-btn"
                        onClick={() => navigate('/job')}
                    >
                        Browse Jobs
                    </button>
                </div>
            ) : (
                /* ============================================ */
                /* CASE 2: SHOW ALL APPLICATIONS */
                /* ============================================ */
                <>
                    <div className="applications-grid">
                        {applications.map((app) => (
                            <div key={app.id} className="application-card">
                                {/* Card Header */}
                                <div className="app-header">
                                    <div className="app-title-section">
                                        <h3 className="app-job-title">{app.jobTitle || 'Untitled'}</h3>
                                        <span className="app-company">{app.companyName || 'Unknown Company'}</span>
                                    </div>
                                    <span 
                                        className="status-badge"
                                        style={{ 
                                            backgroundColor: getStatusColor(app.status),
                                            color: '#fff'
                                        }}
                                    >
                                        {getStatusIcon(app.status)} {app.status || 'PENDING'}
                                    </span>
                                </div>
                                
                                {/* Card Details */}
                                <div className="app-details">
                                    <div className="detail-row">
                                        <span className="detail-label">📍 Location:</span>
                                        <span className="detail-value">{app.location || 'Not specified'}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">📅 Applied On:</span>
                                        <span className="detail-value">
                                            {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            }) : 'Not available'}
                                        </span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">🆔 Application ID:</span>
                                        <span className="detail-value">#{app.id || 'N/A'}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">💼 Job ID:</span>
                                        <span className="detail-value">#{app.jobId || 'N/A'}</span>
                                    </div>
                                </div>

                                {/* Status Timeline */}
                                <div className="app-footer">
                                    <div className="status-timeline">
                                        <div className={`timeline-dot ${app.status !== 'PENDING' ? 'completed' : ''}`}></div>
                                        <div className={`timeline-line ${app.status !== 'PENDING' ? 'completed' : ''}`}></div>
                                        <div className={`timeline-dot ${['REVIEWED', 'SHORTLISTED', 'ACCEPTED', 'REJECTED'].includes(app.status) ? 'completed' : ''}`}></div>
                                        <div className={`timeline-line ${['SHORTLISTED', 'ACCEPTED'].includes(app.status) ? 'completed' : ''}`}></div>
                                        <div className={`timeline-dot ${['SHORTLISTED', 'ACCEPTED'].includes(app.status) ? 'completed' : ''}`}></div>
                                        <div className={`timeline-line ${['ACCEPTED'].includes(app.status) ? 'completed' : ''}`}></div>
                                        <div className={`timeline-dot ${['ACCEPTED'].includes(app.status) ? 'completed' : ''}`}></div>
                                    </div>
                                    <div className="status-labels">
                                        <span>Applied</span>
                                        <span>Reviewed</span>
                                        <span>Shortlisted</span>
                                        <span>Accepted</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Stats Section */}
                    <div className="stats-section">
                        <div className="stat-card">
                            <div className="stat-number">{applications.length}</div>
                            <div className="stat-label">Total Applications</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                {applications.filter(a => a.status === 'PENDING').length}
                            </div>
                            <div className="stat-label">Pending</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                {applications.filter(a => a.status === 'REVIEWED').length}
                            </div>
                            <div className="stat-label">Reviewed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                {applications.filter(a => a.status === 'SHORTLISTED').length}
                            </div>
                            <div className="stat-label">Shortlisted</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                {applications.filter(a => a.status === 'ACCEPTED').length}
                            </div>
                            <div className="stat-label">Accepted</div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default MyApplications;