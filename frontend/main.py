# This is our FastAPI server. It's the "front door" to our application's brain.
import os
import shutil
import logging
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ai_core import process_and_analyze

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- FastAPI App Setup ---
app = FastAPI(title="NIW MVP Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Allows our React app to talk to the backend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a directory to store temporary uploads
UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True, mode=0o700)  # Secure permissions: owner only

@app.post("/analyze-syllabus/")
async def analyze_syllabus_endpoint(syllabus_file: UploadFile = File(...)):
    """
    This endpoint receives a syllabus PDF, saves it temporarily,
    runs the analysis, and returns the results.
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
            
        # Call the AI core function with the path to the saved file
        # We'll use a standard job query for this demo
        job_query = "Data Analyst jobs in United States"
        logger.info("Starting analysis process")
        analysis_result = process_and_analyze(syllabus_path=file_path, job_query=job_query)
        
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

# Main entry point for running the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)