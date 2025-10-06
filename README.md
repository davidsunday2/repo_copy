# NIW MVP - Full Stack Application

This repository contains both the frontend and backend components of the NIW MVP project for EB2 NIW applications focused on generative AI and education in STEM fields.

## Project Structure

```
niw_mvp_combined/
├── backend/          # Python FastAPI backend
├── frontend/         # React frontend application
├── .gitignore        # Comprehensive ignore rules
└── README.md         # This file
```

## Backend (Python FastAPI)

Located in `/backend/` directory.

### Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Environment Variables
Copy `env_template.txt` to `keys.env` and fill in your API keys:
- OpenAI API key
- Pinecone API key
- SERP API key
- Other required credentials

### Run Backend
```bash
cd backend
uvicorn main:app --reload
```

## Frontend (React)

Located in `/frontend/` directory.

### Setup
```bash
cd frontend
npm install
```

### Environment Variables
Copy `env.example` to `.env.local` and configure:
- Firebase configuration
- API endpoints
- Other frontend environment variables

### Run Frontend
```bash
cd frontend
npm start
```

## Features

- **Backend**: FastAPI with AI integration for curriculum analysis
- **Frontend**: React application with modern UI/UX
- **Database**: SQLite for development
- **Authentication**: Firebase integration
- **AI Services**: OpenAI, Pinecone, SERP API integration

## Development Notes

- API keys are excluded from version control for security
- Each component can be developed and tested independently
- The backend serves as the API layer for the frontend application

## Testing Access

This repository is set up for engineer testing and collaboration. Both frontend and backend components are included for full-stack development and testing.

---

**Note**: This project is part of EB2 NIW portfolio focusing on generative AI and education in STEM fields.
