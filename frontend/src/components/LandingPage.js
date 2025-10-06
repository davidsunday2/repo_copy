import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiStar } from 'react-icons/fi';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🚀 Powered by Advanced AI</span>
            </div>
            <h1 className="hero-title">
              Make Course Creation Your 
              <span className="gradient-text"> Competitive Advantage</span>
            </h1>
            <p className="hero-subtitle">
              Equip your institution with the key pillars of a future-proof learning experience. 
              Our AI-powered platform analyzes your curriculum against real-time industry demands 
              and provides actionable insights to keep your students ahead of the curve.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">95%</span>
                <span className="stat-label">Faster Analysis</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Universities Trust Us</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10M+</span>
                <span className="stat-label">Students Impacted</span>
              </div>
            </div>
            <div className="hero-cta">
              <Link to="/signup" className="cta-primary">
                Start Free Trial
                <FiArrowRight className="cta-icon" />
              </Link>
              <Link to="/signup?demo=true" className="cta-secondary">
                Get Demo
              </Link>
            </div>
            <p className="hero-note">
              ✅ No credit card required • ✅ 14-day free trial • ✅ Cancel anytime
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span><span></span><span></span>
                </div>
                <span className="preview-title">Curriculum Analysis Dashboard</span>
              </div>
              <div className="preview-content">
                <div className="skill-gap-card">
                  <h3>🎯 Skills Gap Analysis</h3>
                  <div className="gap-items">
                    <div className="gap-item high">Python</div>
                    <div className="gap-item medium">Machine Learning</div>
                    <div className="gap-item low">Cloud Computing</div>
                  </div>
                </div>
                <div className="recommendation-card">
                  <h3>💡 AI Recommendations</h3>
                  <p>Add a Python Machine Learning project using real-world datasets...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Universities Choose CurriculumAI</h2>
            <p>Transform your curriculum development with AI-powered insights</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered Analysis</h3>
              <p>Our advanced AI analyzes thousands of job postings to identify the exact skills your students need for career success.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-Time Market Data</h3>
              <p>Get live insights from current industry demands. Never let your curriculum fall behind the job market again.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Actionable Recommendations</h3>
              <p>Receive specific project suggestions and curriculum improvements that directly address identified skill gaps.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Industry Alignment</h3>
              <p>Ensure your graduates have the skills employers actually want, increasing job placement rates and satisfaction.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Progress Tracking</h3>
              <p>Monitor curriculum improvements over time and measure the impact of your changes on student outcomes.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏛️</div>
              <h3>Institutional Dashboard</h3>
              <p>Department-wide analytics and reporting tools designed specifically for academic administrators.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>From upload to insights in minutes, not months</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Your Syllabus</h3>
                <p>Simply upload your course syllabus as a PDF. Our system supports multiple formats and languages.</p>
              </div>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>AI Analysis</h3>
                <p>Our AI scans thousands of current job postings and compares them with your curriculum content.</p>
              </div>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get Insights</h3>
                <p>Receive detailed gap analysis and specific recommendations to improve your curriculum.</p>
              </div>
            </div>
            <div className="process-arrow">→</div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Implement Changes</h3>
                <p>Use our actionable recommendations to update your curriculum and track improvements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Trusted by Leading Universities</h2>
            <p>See what academic leaders are saying about CurriculumAI</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="star filled" />
                ))}
              </div>
              <p>"CurriculumAI transformed how we approach curriculum development. Our job placement rates increased by 40% after implementing their recommendations."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Dr. Sarah Johnson</h4>
                  <span>Dean of Computer Science, Tech University</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="star filled" />
                ))}
              </div>
              <p>"The insights we get are incredibly valuable. We've been able to stay ahead of industry trends and prepare our students for tomorrow's jobs."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Prof. Michael Chen</h4>
                  <span>Director of Academic Innovation, State College</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="star filled" />
                ))}
              </div>
              <p>"Easy to use, powerful insights, and excellent support. CurriculumAI is now essential to our curriculum planning process."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Dr. Emily Rodriguez</h4>
                  <span>VP of Academic Affairs, Innovation Institute</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Curriculum?</h2>
            <p>Join hundreds of universities already using CurriculumAI to prepare students for the future of work.</p>
            <div className="cta-buttons">
              <Link to="/signup" className="cta-primary large">
                Start Your Free Trial
                <FiArrowRight className="cta-icon" />
              </Link>
              <Link to="/signup?demo=true" className="cta-secondary large">
                Schedule a Demo
              </Link>
            </div>
            <div className="cta-features">
              <div className="cta-feature">
                <FiCheck className="check-icon" />
                <span>14-day free trial</span>
              </div>
              <div className="cta-feature">
                <FiCheck className="check-icon" />
                <span>No credit card required</span>
              </div>
              <div className="cta-feature">
                <FiCheck className="check-icon" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
