import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser, getCurrentUser, isAuthenticated, isAdmin, isJobSeeker } from '../api/api';
import './Navbar.css';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const isLoggedIn = isAuthenticated();
    const user = getCurrentUser();
    const isUserAdmin = isAdmin();
    const isUserJobSeeker = isJobSeeker();

    const handleLogout = () => {
        logoutUser();
        navigate('/');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <span className="logo-text">JobPortal</span>
                </Link>

                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/" className="nav-link">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/job" className="nav-link">Jobs</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className="nav-link">Contact</Link>
                    </li>

                    {isLoggedIn ? (
                        <>
                            <li className="nav-item">
                                <span className="nav-link user-greeting">
                                    👋 Welcome, {user?.fullName || 'User'}
                                </span>
                            </li>

                            {isUserAdmin && (
                                <li className="nav-item">
                                    <Link to="/recruiter-dashboard" className="nav-link dashboard-link">
                                        Dashboard
                                    </Link>
                                </li>
                            )}

                            {/* ✅ NEW: Show "My Applications" for Job Seekers */}
                            {isUserJobSeeker && (
                                <li className="nav-item">
                                    <Link to="/my-applications" className="nav-link applications-link">
                                        📋 My Applications
                                    </Link>
                                </li>
                            )}

                            <li className="nav-item">
                                <button onClick={handleLogout} className="nav-link logout-btn">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link login-link">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/register" className="nav-link register-link">Register</Link>
                            </li>
                        </>
                    )}
                </ul>

                <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;