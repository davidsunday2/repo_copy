import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const Pricing = () => {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#2d3748' }}>💰 Pricing Plans</h1>
        <p style={{ fontSize: '1.25rem', color: '#4a5568' }}>Choose the perfect plan for your institution</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '3rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Free Trial</h3>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea', marginBottom: '1rem' }}>$0</div>
          <p style={{ marginBottom: '2rem' }}>14 days free</p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> 3 Curriculum Analyses
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Basic Reports
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Email Support
            </li>
          </ul>
          <Link to="/signup" style={{ background: '#667eea', color: 'white', padding: '1rem 2rem', borderRadius: '2rem', textDecoration: 'none', display: 'inline-block' }}>
            Start Free Trial
          </Link>
        </div>

        <div style={{ background: 'white', padding: '3rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center', border: '2px solid #667eea' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Professional</h3>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea', marginBottom: '1rem' }}>$99</div>
          <p style={{ marginBottom: '2rem' }}>per month</p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Unlimited Analyses
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Advanced Analytics
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Priority Support
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Team Collaboration
            </li>
          </ul>
          <Link to="/signup" style={{ background: '#667eea', color: 'white', padding: '1rem 2rem', borderRadius: '2rem', textDecoration: 'none', display: 'inline-block' }}>
            Get Started
          </Link>
        </div>

        <div style={{ background: 'white', padding: '3rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Enterprise</h3>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea', marginBottom: '1rem' }}>Custom</div>
          <p style={{ marginBottom: '2rem' }}>Contact us</p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Everything in Pro
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> API Access
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Custom Integrations
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FiCheck style={{ color: '#48bb78' }} /> Dedicated Support
            </li>
          </ul>
          <Link to="/contact" style={{ background: '#667eea', color: 'white', padding: '1rem 2rem', borderRadius: '2rem', textDecoration: 'none', display: 'inline-block' }}>
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
