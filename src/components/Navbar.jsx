import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser, getCurrentUser, isAuthenticated, isAdmin } from '../api/api';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = isAuthenticated();
  const user = getCurrentUser();
  const isUserAdmin = isAdmin();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    window.location.reload(); // Refresh to update navbar state
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <span className="logo-text">JobPortal</span>
        </Link>

        {/* Navigation Menu */}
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
            // Logged In - Show user info and logout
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

              <li className="nav-item">
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            // Logged Out - Show login and register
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

        {/* Mobile Hamburger Menu */}
        <div className="hamburger">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;