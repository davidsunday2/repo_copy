import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#2d3748' }}>🎓 About CurriculumAI</h1>
        <p style={{ fontSize: '1.25rem', color: '#4a5568' }}>Empowering universities to create future-ready curricula</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#2d3748' }}>Our Mission</h2>
          <p style={{ fontSize: '1.125rem', lineHeight: '1.7', color: '#4a5568', marginBottom: '1.5rem' }}>
            We believe every student deserves to graduate with skills that matter. CurriculumAI bridges the gap 
            between academic education and industry demands using cutting-edge AI technology.
          </p>
          <p style={{ fontSize: '1.125rem', lineHeight: '1.7', color: '#4a5568' }}>
            Our platform analyzes thousands of job postings daily to ensure your curriculum stays ahead of 
            the curve, preparing students for the jobs of tomorrow.
          </p>
        </div>
        <div style={{ background: '#f8fafc', padding: '3rem', borderRadius: '1rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: '#2d3748', textAlign: 'center' }}>Our Impact</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>500+</div>
              <div style={{ color: '#4a5568' }}>Universities</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>10M+</div>
              <div style={{ color: '#4a5568' }}>Students</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>95%</div>
              <div style={{ color: '#4a5568' }}>Faster Analysis</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>40%</div>
              <div style={{ color: '#4a5568' }}>Job Placement Increase</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2d3748' }}>Why Universities Choose Us</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
            <h3 style={{ marginBottom: '1rem' }}>AI-Powered</h3>
            <p style={{ color: '#4a5568' }}>Advanced AI analyzes real-time job market data</p>
          </div>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
            <h3 style={{ marginBottom: '1rem' }}>Fast Results</h3>
            <p style={{ color: '#4a5568' }}>Get insights in minutes, not months</p>
          </div>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ marginBottom: '1rem' }}>Actionable</h3>
            <p style={{ color: '#4a5568' }}>Specific recommendations you can implement</p>
          </div>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏛️</div>
            <h3 style={{ marginBottom: '1rem' }}>Academic Focused</h3>
            <p style={{ color: '#4a5568' }}>Built specifically for educational institutions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
