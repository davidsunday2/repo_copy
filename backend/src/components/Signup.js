import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiCheck } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    institution: '',
    department: ''
  });
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle, error, setError } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setIsDemo(urlParams.get('demo') === 'true');
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || (!isDemo && !formData.password)) {
      setError('Please fill in all required fields');
      return;
    }

    if (isDemo) {
      // Handle demo request (you can send this to your backend)
      console.log('Demo request:', formData);
      alert('Demo request submitted! We\'ll contact you soon.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signup(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        institution: formData.institution,
        department: formData.department
      });
      navigate('/dashboard');
    } catch (error) {
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      console.error('Google signup error:', error);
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
              <h1>{isDemo ? 'Schedule Your Demo' : 'Start Your Free Trial'}</h1>
              <p>
                {isDemo 
                  ? 'Get a personalized demo and see how CurriculumAI can transform your institution'
                  : 'Join hundreds of universities already using CurriculumAI'
                }
              </p>
              {!isDemo && (!process.env.REACT_APP_FIREBASE_API_KEY || 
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
                  🎮 <strong>Demo Mode:</strong> Account creation will work without Firebase setup!
                </div>
              )}
            </div>

            <button 
              className="google-auth-btn" 
              onClick={handleGoogleSignup}
              disabled={loading}
            >
              <FcGoogle className="google-icon" />
              {loading ? 'Signing up...' : 'Continue with Google'}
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

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <div className="input-container">
                    <FiUser className="input-icon" />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <div className="input-container">
                    <FiUser className="input-icon" />
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
              </div>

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
                    placeholder="john.doe@university.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="institution">Institution</label>
                <div className="input-container">
                  <input
                    type="text"
                    id="institution"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="University of Technology"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="department">Department</label>
                <div className="input-container">
                  <input
                    type="text"
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Computer Science"
                    required
                  />
                </div>
              </div>

              {!isDemo && (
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
                </div>
              )}

              <button 
                type="submit" 
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading 
                  ? (isDemo ? 'Submitting...' : 'Creating Account...') 
                  : (isDemo ? 'Schedule Demo' : 'Start Free Trial')
                }
              </button>
            </form>

            <p className="auth-footer">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>

        <div className="auth-benefits-section">
          <div className="benefits-content">
            <h2>What You Get</h2>
            <div className="benefits-list">
              <div className="benefit-item">
                <FiCheck className="benefit-icon" />
                <div>
                  <h3>14-Day Free Trial</h3>
                  <p>Full access to all features with no credit card required</p>
                </div>
              </div>
              <div className="benefit-item">
                <FiCheck className="benefit-icon" />
                <div>
                  <h3>Real-Time Analysis</h3>
                  <p>Get instant insights from live job market data</p>
                </div>
              </div>
              <div className="benefit-item">
                <FiCheck className="benefit-icon" />
                <div>
                  <h3>AI-Powered Recommendations</h3>
                  <p>Receive specific project suggestions for curriculum improvement</p>
                </div>
              </div>
              <div className="benefit-item">
                <FiCheck className="benefit-icon" />
                <div>
                  <h3>Institutional Dashboard</h3>
                  <p>Department-wide analytics and progress tracking</p>
                </div>
              </div>
              <div className="benefit-item">
                <FiCheck className="benefit-icon" />
                <div>
                  <h3>Priority Support</h3>
                  <p>Direct access to our curriculum experts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
