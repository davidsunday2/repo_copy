# CurriculumCatalyst - Full Stack Application

A comprehensive curriculum analysis platform that helps identify skill gaps between academic syllabi and current job market requirements.

## 🚀 Features

### Backend (FastAPI)
- PDF syllabus upload and processing
- Real-time job market analysis using SerpAPI
- AI-powered gap analysis using OpenAI and LangChain
- Vector database storage with Pinecone
- RESTful API endpoints
- Comprehensive logging and error handling

### Frontend (React)
- Modern, responsive user interface
- User authentication with Firebase
- Interactive dashboard for curriculum analysis
- Real-time progress tracking
- Mobile-friendly design

## 🛠️ Tech Stack

**Backend:**
- Python 3.8+
- FastAPI
- OpenAI GPT models
- Pinecone vector database
- SerpAPI for job market data
- LangChain for AI processing

**Frontend:**
- React 18
- Firebase Authentication
- Modern CSS with responsive design
- Component-based architecture

## 📋 Prerequisites

- Node.js 16+ (for frontend)
- Python 3.8+ (for backend)
- API keys for:
  - OpenAI
  - Pinecone
  - SerpAPI
  - Firebase (for frontend)

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd niw_mvp_backend
   ```

2. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp env_template.txt .env
   # Edit .env with your actual API keys
   ```

5. **Run the backend:**
   ```bash
   python main.py
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd niw_mvp_frontend/niw_mvp_frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Firebase configuration:**
   - Copy `env.example` to `.env`
   - Add your Firebase configuration

4. **Run the frontend:**
   ```bash
   npm start
   ```

## 📡 API Endpoints

### Backend API (http://localhost:8000)

- **POST /analyze-syllabus/** - Upload and analyze PDF syllabus
- **GET /** - Health check endpoint
- **GET /docs** - Interactive API documentation
- **GET /redoc** - ReDoc API documentation

### Frontend (http://localhost:3000)

- **/** - Landing page
- **/login** - User authentication
- **/dashboard** - Main application interface
- **/about** - About page
- **/pricing** - Pricing information

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```
OPENAI_API_KEY=your_openai_api_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
SERPAPI_API_KEY=your_serpapi_api_key_here
```

**Frontend (.env):**
```
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
```

## 🧪 Testing

### Backend Tests
```bash
# Test Pinecone connection
python test_pinecone.py

# Test SerpAPI connection
python test_serpapi.py
```

### Frontend Tests
```bash
npm test
```

## 📁 Project Structure

```
CurriculumCatalyst/
├── niw_mvp_backend/           # Backend API
│   ├── main.py               # FastAPI application
│   ├── ai_core.py            # AI processing logic
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
├── niw_mvp_frontend/         # Frontend React app
│   └── niw_mvp_frontend/
│       ├── src/              # React source code
│       ├── public/           # Static assets
│       ├── package.json      # Node dependencies
│       └── .env              # Frontend environment
└── README.md                 # This file
```

## 🔒 Security

- API keys are protected by `.gitignore`
- Environment variables are not committed to version control
- CORS configured for secure cross-origin requests
- Input validation and sanitization

## 🚀 Deployment

### Backend Deployment
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Frontend Deployment
```bash
npm run build
# Deploy the build/ folder to your hosting service
```

## 📝 License

[Add your license information here]

## 🤝 Contributing

[Add contribution guidelines here]

## 📞 Support

[Add support contact information here]