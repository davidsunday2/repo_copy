import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiTwitter, FiLinkedin, FiFacebook } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🎓</span>
              <span className="logo-text">CurriculumAI</span>
            </div>
            <p className="footer-description">
              Empowering universities to create future-ready curricula with AI-powered insights and real-time industry analysis.
            </p>
            <div className="social-links">
              <button className="social-link" onClick={() => console.log('Social link')}>
                <FiTwitter />
              </button>
              <button className="social-link" onClick={() => console.log('Social link')}>
                <FiLinkedin />
              </button>
              <button className="social-link" onClick={() => console.log('Social link')}>
                <FiFacebook />
              </button>
            </div>
          </div>

          <div className="footer-section">
            <h3>Product</h3>
            <ul className="footer-links">
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/docs">Documentation</Link></li>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/signup">Free Trial</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Company</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/press">Press</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Support</h3>
            <ul className="footer-links">
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/status">System Status</Link></li>
              <li><Link to="/security">Security</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>hello@curriculumai.com</span>
              </div>
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <FiMapPin className="contact-icon" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 CurriculumAI. All rights reserved.</p>
            <div className="footer-legal">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
