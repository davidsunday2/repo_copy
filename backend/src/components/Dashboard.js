import React, { useState } from 'react';
import axios from 'axios';
import Plot from 'react-plotly.js';
import { marked } from 'marked';
import { FiUpload, FiFileText, FiTrendingUp, FiUsers } from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setAnalysisResult(null);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Please upload a syllabus file first.');
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    setError('');

    const formData = new FormData();
    formData.append('syllabus_file', file);

    try {
      const response = await axios.post('http://localhost:8000/analyze-syllabus/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setAnalysisResult(response.data);
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Curriculum Analysis Dashboard</h1>
            <p>Upload your course syllabus to get AI-powered insights and recommendations</p>
          </div>
          <div className="dashboard-stats">
            <div className="stat-card">
              <FiFileText className="stat-icon" />
              <div className="stat-info">
                <span className="stat-number">1,247</span>
                <span className="stat-label">Analyses Completed</span>
              </div>
            </div>
            <div className="stat-card">
              <FiTrendingUp className="stat-icon" />
              <div className="stat-info">
                <span className="stat-number">89%</span>
                <span className="stat-label">Improvement Rate</span>
              </div>
            </div>
            <div className="stat-card">
              <FiUsers className="stat-icon" />
              <div className="stat-info">
                <span className="stat-number">45</span>
                <span className="stat-label">Universities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="upload-section">
          <div className="upload-card">
            <div className="upload-header">
              <FiUpload className="upload-icon" />
              <h2>Analyze Your Curriculum</h2>
              <p>Upload a course syllabus to receive detailed gap analysis and improvement recommendations</p>
            </div>

            <form onSubmit={handleSubmit} className="upload-form">
              <div className="file-input-container">
                <input 
                  type="file" 
                  onChange={handleFileChange} 
                  accept=".pdf"
                  id="file-upload"
                  className="file-input"
                />
                <label 
                  htmlFor="file-upload" 
                  className={`file-input-label ${file ? 'has-file' : ''}`}
                >
                  <div className="file-input-content">
                    <span className="file-upload-icon">📄</span>
                    {file ? (
                      <div className="file-selected">
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>
                    ) : (
                      <div className="file-placeholder">
                        <span className="file-text">Drop your syllabus here or click to browse</span>
                        <span className="file-hint">Supports PDF files up to 10MB</span>
                      </div>
                    )}
                  </div>
                </label>
              </div>
              
              <button 
                type="submit" 
                disabled={isLoading || !file}
                className="analyze-btn"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Analyzing Curriculum...
                  </>
                ) : (
                  <>
                    <FiTrendingUp />
                    Analyze Syllabus
                  </>
                )}
              </button>
            </form>

            {error && <div className="error-message">{error}</div>}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="loading-section">
            <div className="loading-card">
              <div className="loading-animation">
                <div className="loading-spinner large"></div>
              </div>
              <h3>AI Analysis in Progress</h3>
              <p>Our AI is analyzing your curriculum against current industry demands...</p>
              <div className="loading-steps">
                <div className="loading-step active">📊 Extracting curriculum content</div>
                <div className="loading-step active">🔍 Scanning job market data</div>
                <div className="loading-step active">🤖 Identifying skill gaps</div>
                <div className="loading-step">💡 Generating recommendations</div>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {analysisResult && (
          <div className="results-section">
            <div className="results-header">
              <h2>Analysis Results</h2>
              <p>Here's what we found about your curriculum</p>
            </div>

            <div className="results-grid">
              {/* Skill Gaps Chart */}
              <div className="result-card chart-card">
                <div className="card-header">
                  <h3>Identified Skill Gaps</h3>
                  <p>Skills in high demand but missing from your curriculum</p>
                </div>
                <div className="chart-container">
                  <Plot
                    data={[
                      {
                        x: analysisResult.skill_gaps.map((_, i) => analysisResult.skill_gaps.length - i),
                        y: analysisResult.skill_gaps,
                        type: 'bar',
                        orientation: 'h',
                        marker: { 
                          color: analysisResult.skill_gaps.map((_, i) => 
                            `rgba(102, 126, 234, ${0.9 - (i * 0.15)})`
                          ),
                          line: { color: '#667eea', width: 1 }
                        },
                      },
                    ]}
                    layout={{
                      autosize: true,
                      yaxis: { 
                        automargin: true,
                        tickfont: { size: 12, color: '#4a5568', family: 'Inter' }
                      },
                      xaxis: { 
                        title: 'Priority Level',
                        titlefont: { size: 14, color: '#4a5568', family: 'Inter' },
                        tickfont: { size: 11, color: '#4a5568', family: 'Inter' }
                      },
                      plot_bgcolor: 'rgba(0,0,0,0)',
                      paper_bgcolor: 'rgba(0,0,0,0)',
                      margin: { l: 120, r: 20, t: 20, b: 60 },
                      font: { family: 'Inter, sans-serif' }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '400px' }}
                    config={{ displayModeBar: false }}
                  />
                </div>
              </div>
              
              {/* AI Recommendations */}
              <div className="result-card recommendation-card">
                <div className="card-header">
                  <h3>AI-Powered Recommendations</h3>
                  <p>Specific actions to improve your curriculum</p>
                </div>
                <div className="recommendation-content">
                  <div
                    className="recommendation-text"
                    dangerouslySetInnerHTML={{ 
                      __html: marked.parse(analysisResult.project_recommendation) 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="action-items">
              <h3>Next Steps</h3>
              <div className="action-grid">
                <div className="action-card">
                  <span className="action-icon">📋</span>
                  <h4>Download Report</h4>
                  <p>Get a detailed PDF report of this analysis</p>
                  <button className="action-btn">Download PDF</button>
                </div>
                <div className="action-card">
                  <span className="action-icon">📧</span>
                  <h4>Share Results</h4>
                  <p>Email this analysis to your department colleagues</p>
                  <button className="action-btn">Share via Email</button>
                </div>
                <div className="action-card">
                  <span className="action-icon">📅</span>
                  <h4>Schedule Follow-up</h4>
                  <p>Book a consultation with our curriculum experts</p>
                  <button className="action-btn">Schedule Call</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
