import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, error, setError } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      console.error('Google login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-content">
        <div className="auth-form-section">
          <div className="auth-form-container">
            <div className="auth-header">
              <h1>Welcome Back</h1>
              <p>Sign in to your CurriculumAI account</p>
              {(!process.env.REACT_APP_FIREBASE_API_KEY || 
                process.env.REACT_APP_FIREBASE_API_KEY === 'demo-api-key') && (
                <div style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  marginTop: '1rem',
                  fontSize: '0.9rem',
                  textAlign: 'center'
                }}>
                  🎮 <strong>Demo Mode:</strong> Authentication will work without Firebase setup!
                </div>
              )}
            </div>

            <button 
              className="google-auth-btn" 
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <FcGoogle className="google-icon" />
              {loading ? 'Signing in...' : 'Continue with Google'}
            </button>

            <div className="auth-divider">
              <span>or</span>
            </div>

            {error && (
              <div className="error-message" style={{ 
                background: '#fed7d7', 
                color: '#c53030', 
                padding: '1rem', 
                borderRadius: '0.75rem', 
                marginBottom: '1rem',
                border: '1px solid #fbb6ce'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-container">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@university.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-container">
                  <FiLock className="input-icon" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div className="forgot-password">
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
              </div>

              <button 
                type="submit" 
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <p className="auth-footer">
              Don't have an account? <Link to="/signup">Start free trial</Link>
            </p>
          </div>
        </div>

        <div className="auth-benefits-section">
          <div className="benefits-content">
            <h2>Welcome Back!</h2>
            <div className="benefits-list">
              <div className="benefit-item">
                <span style={{fontSize: '2rem'}}>🎯</span>
                <div>
                  <h3>Continue Your Analysis</h3>
                  <p>Pick up where you left off with your curriculum analysis projects</p>
                </div>
              </div>
              <div className="benefit-item">
                <span style={{fontSize: '2rem'}}>📊</span>
                <div>
                  <h3>View Your Dashboard</h3>
                  <p>Access your institutional analytics and progress reports</p>
                </div>
              </div>
              <div className="benefit-item">
                <span style={{fontSize: '2rem'}}>🤝</span>
                <div>
                  <h3>Team Collaboration</h3>
                  <p>Work with your department colleagues on curriculum improvements</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
