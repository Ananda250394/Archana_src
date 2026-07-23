const API_BASE_URL = 'http://localhost:8080/api';

// ========================================
// AUTHENTICATION ENDPOINTS
// ========================================

// Register User (Job Seeker or Admin)
export const registerUser = async (userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Registration Failed');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Login User
export const loginUser = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login Failed');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// ========================================
// JOB ENDPOINTS
// ========================================

// Get All Jobs
export const getAllJobs = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/all`);

        if (!response.ok) {
            throw new Error('Failed to fetch jobs');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Get Job by ID
export const getJobById = async (jobId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`);

        if (!response.ok) {
            throw new Error('Job not found');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Create Job (Admin Only)
export const createJob = async (jobData, adminId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/create?adminId=${adminId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(jobData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create job');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// ✅ UPDATED: Apply for Job (Job Seeker Only) - Now sends application data
export const applyForJob = async (jobId, jobSeekerId, applicationData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/apply/${jobId}?jobSeekerId=${jobSeekerId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(applicationData)  // ← Sending form data
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to apply for job');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Get Jobs by Admin
export const getJobsByAdmin = async (adminId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/admin/${adminId}`);

        if (!response.ok) {
            throw new Error('Failed to fetch admin jobs');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// ========================================
// ✅ NEW: APPLICATION ENDPOINTS
// ========================================

// Get applications for admin (See all applicants for their jobs)
export const getApplicationsForAdmin = async (adminId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/applications/admin/${adminId}`);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch applications');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Get applications for job seeker (See their own applications)
export const getMyApplications = async (jobSeekerId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/jobs/applications/jobseeker/${jobSeekerId}`);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch your applications');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// Update application status (Admin only)
export const updateApplicationStatus = async (applicationId, status, adminId) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/jobs/applications/${applicationId}/status?status=${status}&adminId=${adminId}`,
            { 
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update status');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// ========================================
// CONTACT ENDPOINT
// ========================================

// Send Contact Message
export const sendContactMessage = async (messageData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/contact/send`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(messageData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to send message');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

// ========================================
// USER SESSION MANAGEMENT
// ========================================

export const setUserSession = (user, role) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', role);
    localStorage.setItem('userId', user.id);
};

export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const getCurrentRole = () => {
    return localStorage.getItem('role');
};

export const getCurrentUserId = () => {
    return localStorage.getItem('userId');
};

export const isAuthenticated = () => {
    return localStorage.getItem('user') !== null;
};

export const isAdmin = () => {
    return localStorage.getItem('role') === 'ADMIN';
};

export const isJobSeeker = () => {
    return localStorage.getItem('role') === 'JOB_SEEKER';
};

export const logoutUser = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
};