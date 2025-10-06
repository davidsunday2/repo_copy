import React from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiPlay, FiDownload, FiHelpCircle } from 'react-icons/fi';
import './Documentation.css';

const Documentation = () => {
  return (
    <div className="documentation">
      <div className="docs-container">
        {/* Header */}
        <div className="docs-header">
          <h1>📚 Documentation</h1>
          <p>Everything you need to get started with CurriculumAI</p>
        </div>

        {/* Quick Start */}
        <section className="docs-section">
          <h2>🚀 Quick Start Guide</h2>
          <div className="quick-start-grid">
            <div className="quick-start-card">
              <div className="step-number">1</div>
              <h3>Create Account</h3>
              <p>Sign up for your free trial account using your institutional email.</p>
              <Link to="/signup" className="docs-link">Get Started →</Link>
            </div>
            <div className="quick-start-card">
              <div className="step-number">2</div>
              <h3>Upload Syllabus</h3>
              <p>Upload your course syllabus as a PDF to begin the analysis.</p>
              <Link to="/dashboard" className="docs-link">Try Now →</Link>
            </div>
            <div className="quick-start-card">
              <div className="step-number">3</div>
              <h3>Review Results</h3>
              <p>Get AI-powered insights and actionable curriculum recommendations.</p>
              <a href="#results-guide" className="docs-link">Learn More →</a>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="docs-content">
          <div className="docs-sidebar">
            <div className="sidebar-section">
              <h3>Getting Started</h3>
              <ul>
                <li><a href="#overview">Platform Overview</a></li>
                <li><a href="#account-setup">Account Setup</a></li>
                <li><a href="#first-analysis">First Analysis</a></li>
              </ul>
            </div>
            <div className="sidebar-section">
              <h3>Features</h3>
              <ul>
                <li><a href="#upload-formats">Supported Formats</a></li>
                <li><a href="#analysis-process">Analysis Process</a></li>
                <li><a href="#results-guide">Understanding Results</a></li>
                <li><a href="#recommendations">AI Recommendations</a></li>
              </ul>
            </div>
            <div className="sidebar-section">
              <h3>Advanced</h3>
              <ul>
                <li><a href="#api-access">API Access</a></li>
                <li><a href="#bulk-analysis">Bulk Analysis</a></li>
                <li><a href="#integrations">Integrations</a></li>
              </ul>
            </div>
          </div>

          <div className="docs-main">
            <article id="overview" className="docs-article">
              <h2>🎯 Platform Overview</h2>
              <p>
                CurriculumAI is an AI-powered platform designed to help universities analyze their curricula 
                against real-time industry demands. Our system provides actionable insights to ensure your 
                students graduate with the skills employers actually need.
              </p>
              
              <h3>Key Features</h3>
              <ul>
                <li><strong>Real-time Job Market Analysis:</strong> Our AI scans thousands of current job postings daily</li>
                <li><strong>Skill Gap Identification:</strong> Automatically identify missing or underrepresented skills</li>
                <li><strong>AI-Powered Recommendations:</strong> Get specific project suggestions for curriculum improvement</li>
                <li><strong>Progress Tracking:</strong> Monitor improvements over time with detailed analytics</li>
                <li><strong>Institutional Dashboard:</strong> Department-wide insights and collaboration tools</li>
              </ul>
            </article>

            <article id="account-setup" className="docs-article">
              <h2>⚙️ Account Setup</h2>
              
              <h3>Creating Your Account</h3>
              <ol>
                <li>Visit the <Link to="/signup">signup page</Link></li>
                <li>Enter your institutional email address</li>
                <li>Complete your profile with institution and department information</li>
                <li>Verify your email address</li>
                <li>Start your 14-day free trial</li>
              </ol>

              <h3>Institution Verification</h3>
              <p>
                We verify academic institutions to ensure our platform is used by legitimate educational organizations. 
                This process typically takes 1-2 business days.
              </p>

              <h3>Team Collaboration</h3>
              <p>
                You can invite colleagues from your department to collaborate on curriculum analysis. 
                Go to Settings → Team Management to send invitations.
              </p>
            </article>

            <article id="first-analysis" className="docs-article">
              <h2>🔍 Your First Analysis</h2>
              
              <h3>Preparing Your Syllabus</h3>
              <p>For best results, ensure your syllabus includes:</p>
              <ul>
                <li>Course objectives and learning outcomes</li>
                <li>Topics covered throughout the semester</li>
                <li>Technologies, tools, and software used</li>
                <li>Project descriptions and assignments</li>
                <li>Prerequisites and required skills</li>
              </ul>

              <h3>Upload Process</h3>
              <ol>
                <li>Navigate to your <Link to="/dashboard">dashboard</Link></li>
                <li>Click "Upload Syllabus" or drag and drop your PDF</li>
                <li>Wait for the AI analysis to complete (typically 2-5 minutes)</li>
                <li>Review your results and recommendations</li>
              </ol>
            </article>

            <article id="upload-formats" className="docs-article">
              <h2>📄 Supported Formats</h2>
              
              <h3>File Types</h3>
              <ul>
                <li><strong>PDF:</strong> Primary supported format (recommended)</li>
                <li><strong>Word Documents:</strong> .docx files (coming soon)</li>
                <li><strong>Text Files:</strong> .txt files with structured content</li>
              </ul>

              <h3>File Requirements</h3>
              <ul>
                <li>Maximum file size: 10MB</li>
                <li>Text must be selectable (not scanned images)</li>
                <li>English language content (other languages coming soon)</li>
                <li>Clear structure with headings and sections</li>
              </ul>
            </article>

            <article id="results-guide" className="docs-article">
              <h2>📊 Understanding Your Results</h2>
              
              <h3>Skill Gap Analysis</h3>
              <p>
                The skill gap chart shows skills that are in high demand in the job market but 
                are missing or underrepresented in your curriculum. Skills are ranked by priority 
                based on:
              </p>
              <ul>
                <li>Frequency of mentions in job postings</li>
                <li>Salary impact of the skill</li>
                <li>Growth trend in demand</li>
                <li>Relevance to your field of study</li>
              </ul>

              <h3>AI Recommendations</h3>
              <p>
                Our AI generates specific, actionable project recommendations that address the 
                most critical skill gaps. Each recommendation includes:
              </p>
              <ul>
                <li>Project objectives and learning outcomes</li>
                <li>Detailed implementation steps</li>
                <li>Required tools and technologies</li>
                <li>Assessment criteria</li>
                <li>Expected time commitment</li>
              </ul>
            </article>

            <article id="api-access" className="docs-article">
              <h2>🔌 API Access</h2>
              
              <h3>Getting Started with the API</h3>
              <p>
                Our REST API allows you to integrate CurriculumAI into your existing systems. 
                API access is available for Pro and Enterprise plans.
              </p>

              <h3>Authentication</h3>
              <pre><code>{`
curl -X POST https://api.curriculumai.com/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "file=@syllabus.pdf"
              `}</code></pre>

              <h3>Response Format</h3>
              <pre><code>{`
{
  "analysis_id": "12345",
  "skill_gaps": ["Python", "Machine Learning", "AWS"],
  "recommendations": {
    "title": "Machine Learning Project",
    "description": "...",
    "implementation_steps": [...]
  },
  "confidence_score": 0.92
}
              `}</code></pre>
            </article>
          </div>
        </div>

        {/* Resources */}
        <section className="docs-resources">
          <h2>📚 Additional Resources</h2>
          <div className="resources-grid">
            <div className="resource-card">
              <FiPlay className="resource-icon" />
              <h3>Video Tutorials</h3>
              <p>Step-by-step video guides for common tasks</p>
              <button className="resource-link" onClick={() => console.log('Feature coming soon')}>Watch Videos</button>
            </div>
            <div className="resource-card">
              <FiDownload className="resource-icon" />
              <h3>Sample Syllabi</h3>
              <p>Download example syllabi to test the platform</p>
              <button className="resource-link" onClick={() => console.log('Feature coming soon')}>Download Samples</button>
            </div>
            <div className="resource-card">
              <FiBook className="resource-icon" />
              <h3>Best Practices Guide</h3>
              <p>Tips for writing effective course syllabi</p>
              <button className="resource-link" onClick={() => console.log('Feature coming soon')}>Read Guide</button>
            </div>
            <div className="resource-card">
              <FiHelpCircle className="resource-icon" />
              <h3>FAQ</h3>
              <p>Answers to frequently asked questions</p>
              <Link to="/help" className="resource-link">View FAQ</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Documentation;
