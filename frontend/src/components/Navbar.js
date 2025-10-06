import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <span className="logo-icon">🎓</span>
          <span className="logo-text">CurriculumAI</span>
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          
          <Link 
            to="/about" 
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            About
          </Link>

          <div 
            className="nav-dropdown"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <span className="nav-link dropdown-trigger">
              Resources <FiChevronDown className="dropdown-icon" />
            </span>
            <div className={`dropdown-menu ${resourcesOpen ? 'show' : ''}`}>
              <Link to="/docs" className="dropdown-item" onClick={closeMenu}>
                📚 Documentation
              </Link>
              <Link to="/help" className="dropdown-item" onClick={closeMenu}>
                ❓ Help Center
              </Link>
              <Link to="/pricing" className="dropdown-item" onClick={closeMenu}>
                💰 Pricing
              </Link>
            </div>
          </div>

          <div className="nav-auth-section">
            {currentUser ? (
              <>
                <Link to="/dashboard" className="nav-link" onClick={closeMenu}>
                  Dashboard
                </Link>
                <div 
                  className="nav-dropdown user-menu"
                  onMouseEnter={() => setUserMenuOpen(true)}
                  onMouseLeave={() => setUserMenuOpen(false)}
                >
                  <span className="nav-link dropdown-trigger user-trigger">
                    <FiUser className="user-icon" />
                    {currentUser.displayName?.split(' ')[0] || 'Account'}
                    <FiChevronDown className="dropdown-icon" />
                  </span>
                  <div className={`dropdown-menu user-dropdown ${userMenuOpen ? 'show' : ''}`}>
                    <div className="dropdown-item user-info">
                      <strong>{currentUser.displayName || 'User'}</strong>
                      <span>{currentUser.email}</span>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link to="/dashboard" className="dropdown-item" onClick={closeMenu}>
                      <FiUser className="dropdown-item-icon" />
                      Dashboard
                    </Link>
                    <button className="dropdown-item logout-btn" onClick={handleLogout}>
                      <FiLogOut className="dropdown-item-icon" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link login-btn" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/signup" className="nav-cta-btn free-trial-btn" onClick={closeMenu}>
                  Free Trial
                </Link>
                <Link to="/signup?demo=true" className="nav-cta-btn demo-btn" onClick={closeMenu}>
                  Get Demo
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
