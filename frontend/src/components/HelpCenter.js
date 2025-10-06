import React from 'react';
import { FiSearch, FiMail, FiMessageCircle } from 'react-icons/fi';

const HelpCenter = () => {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#2d3748' }}>❓ Help Center</h1>
        <p style={{ fontSize: '1.25rem', color: '#4a5568' }}>Get help and support for CurriculumAI</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <FiSearch style={{ fontSize: '3rem', color: '#667eea', marginBottom: '1rem' }} />
          <h3>Search FAQ</h3>
          <p>Find quick answers to common questions</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <FiMail style={{ fontSize: '3rem', color: '#667eea', marginBottom: '1rem' }} />
          <h3>Email Support</h3>
          <p>Contact our support team via email</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <FiMessageCircle style={{ fontSize: '3rem', color: '#667eea', marginBottom: '1rem' }} />
          <h3>Live Chat</h3>
          <p>Chat with our support team in real-time</p>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
