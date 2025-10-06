# This is our FastAPI server. It's the "front door" to our application's brain.
import os
import shutil
import logging
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from ai_core import process_and_analyze
from typing import Optional

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- FastAPI App Setup ---
app = FastAPI(title="NIW MVP Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # Allows our React app to talk to the backend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a directory to store temporary uploads
UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True, mode=0o700)  # Secure permissions: owner only

def build_enhanced_job_query(target_role, experience_level, industry_focus, location, filename):
    """
    Build an enhanced job query based on the provided parameters.
    Implements enhancements 1, 2, and 3: Role-specific targeting, experience level filtering, and industry focus.
    """
    # Role-specific job classification (Enhancement 1)
    if target_role:
        role_query = target_role
    else:
        # Fallback to filename-based detection
        course_subject = filename.lower()
        if 'data' in course_subject or 'analytics' in course_subject:
            role_query = "Data Analyst OR Data Scientist"
        elif 'computer' in course_subject or 'cs' in course_subject or 'programming' in course_subject:
            role_query = "Software Engineer OR Software Developer"
        elif 'business' in course_subject or 'management' in course_subject:
            role_query = "Business Analyst OR Product Manager"
        elif 'engineering' in course_subject:
            role_query = "Engineer"
        else:
            role_query = "entry level"
    
    # Experience level segmentation (Enhancement 2)
    experience_filters = {
        "entry": "entry level OR junior OR 0-2 years experience",
        "mid": "mid level OR 2-5 years experience OR intermediate",
        "senior": "senior OR 5+ years experience OR lead OR principal"
    }
    experience_filter = experience_filters.get(experience_level, experience_filters["entry"])
    
    # Industry-specific role mapping (Enhancement 3)
    industry_context = ""
    if industry_focus:
        industry_context = f" {industry_focus} industry"
    
    # Build the complete query
    job_query = f"{role_query} {experience_filter}{industry_context} jobs in {location}"
    
    return job_query

@app.post("/analyze-syllabus/")
async def analyze_syllabus_endpoint(
    syllabus_file: UploadFile = File(...),
    target_role: Optional[str] = Form(None),
    experience_level: Optional[str] = Form("entry"),
    industry_focus: Optional[str] = Form(None),
    location: Optional[str] = Form("United States")
):
    """
    This endpoint receives a syllabus PDF and analysis parameters, saves it temporarily,
    runs the enhanced analysis, and returns the results.
    
    Parameters:
    - target_role: Specific job role to analyze against (e.g., "Data Scientist", "Software Engineer")
    - experience_level: Target experience level ("entry", "mid", "senior")
    - industry_focus: Specific industry focus (e.g., "healthcare", "fintech", "e-commerce")
    - location: Geographic location for job search (default: "United States")
    """
    file_path = None
    try:
        logger.info(f"Received file upload: {syllabus_file.filename}")
        
        # Validate file type
        if not syllabus_file.filename.lower().endswith('.pdf'):
            logger.warning(f"Invalid file type uploaded: {syllabus_file.filename}")
            raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
        # Save the uploaded file to a temporary location
        file_path = os.path.join(UPLOAD_DIR, syllabus_file.filename)
        logger.info(f"Saving file to: {file_path}")
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(syllabus_file.file, buffer)
            
        # Build enhanced job query based on parameters
        job_query = build_enhanced_job_query(
            target_role=target_role,
            experience_level=experience_level,
            industry_focus=industry_focus,
            location=location,
            filename=syllabus_file.filename
        )
        
        logger.info(f"Starting enhanced analysis with query: {job_query}")
        analysis_result = process_and_analyze(
            syllabus_path=file_path, 
            job_query=job_query,
            target_role=target_role,
            experience_level=experience_level,
            industry_focus=industry_focus
        )
        
        logger.info("Analysis completed successfully")
        return analysis_result

    except ValueError as e:
        # Handle configuration/environment errors
        logger.error(f"Configuration error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Configuration error: {str(e)}")
    except Exception as e:
        # If anything goes wrong, we return an error
        logger.error(f"Processing error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")
    finally:
        # Clean up the uploaded file
        if file_path and os.path.exists(file_path):
            logger.info(f"Cleaning up temporary file: {file_path}")
            os.remove(file_path)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Curriculum-to-Career Gap Analyzer API"}

@app.get("/analysis-options/")
def get_analysis_options():
    """
    Returns available options for role-specific analysis.
    """
    return {
        "target_roles": [
            "Data Scientist",
            "Data Analyst", 
            "Machine Learning Engineer",
            "Software Engineer",
            "Software Developer",
            "Business Analyst",
            "Product Manager",
            "DevOps Engineer",
            "Cloud Engineer",
            "Data Engineer",
            "Full Stack Developer",
            "Frontend Developer",
            "Backend Developer",
            "Mobile Developer",
            "Cybersecurity Analyst",
            "UX/UI Designer",
            "Project Manager",
            "Technical Writer"
        ],
        "experience_levels": [
            {"value": "entry", "label": "Entry Level (0-2 years)"},
            {"value": "mid", "label": "Mid Level (2-5 years)"},
            {"value": "senior", "label": "Senior Level (5+ years)"}
        ],
        "industry_focus": [
            "Healthcare",
            "Fintech",
            "E-commerce",
            "Education",
            "Manufacturing",
            "Retail",
            "Government",
            "Non-profit",
            "Consulting",
            "Media & Entertainment",
            "Real Estate",
            "Transportation",
            "Energy",
            "Telecommunications",
            "Aerospace",
            "Automotive"
        ],
        "locations": [
            "United States",
            "Canada",
            "United Kingdom",
            "Germany",
            "France",
            "Australia",
            "Singapore",
            "India",
            "Brazil",
            "Mexico"
        ]
    }

# Main entry point for running the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)