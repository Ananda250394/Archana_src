import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, setUserSession, isAdmin } from '../api/api';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call the real backend API
      const result = await loginUser(email, password);
      
      if (result.user) {
        // Save user session
        setUserSession(result.user, result.role);
        
        // Redirect based on role
        if (isAdmin()) {
          navigate('/recruiter-dashboard');
        } else {
          navigate('/job');
        }
      }
    } catch (error) {
      setError(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Please enter your details to login</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address:</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>Password:</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account? <a href="/register">Register here</a>
          </p>
          <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '10px' }}>
            Test Accounts:<br />
            Admin: admin@example.com / admin123<br />
            Job Seeker: john@example1.com / password123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;