#!/usr/bin/env python3
"""
Debug script to test the AI core function directly and see the exact error.
"""

import os
import sys
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def test_process_and_analyze():
    """Test the process_and_analyze function directly"""
    
    print("🔍 Testing AI core function directly...")
    
    try:
        from ai_core import process_and_analyze
        print("✅ Successfully imported process_and_analyze")
    except Exception as e:
        print(f"❌ Error importing ai_core: {e}")
        import traceback
        traceback.print_exc()
        return False
    
    # Test with the actual PDF file
    test_file = "Sample_Data_Science_Syllabus.pdf"
    
    if not os.path.exists(test_file):
        print(f"❌ Test PDF not found: {test_file}")
        return False
    
    try:
        print("🚀 Calling process_and_analyze...")
        result = process_and_analyze(
            syllabus_path=test_file,
            job_query="Data Analyst jobs in United States"
        )
        print("✅ Success! Result:")
        print(result)
        return True
        
    except Exception as e:
        print(f"❌ Error in process_and_analyze: {e}")
        import traceback
        traceback.print_exc()
        return False
    
    finally:
        # Don't remove the PDF file as it's our test file
        pass

if __name__ == "__main__":
    success = test_process_and_analyze()
    if success:
        print("\n🎉 AI core function is working!")
    else:
        print("\n💥 AI core function failed - check errors above")
