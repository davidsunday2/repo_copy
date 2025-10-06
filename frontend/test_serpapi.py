import os
from dotenv import load_dotenv
from langchain_community.utilities import SerpAPIWrapper

# This script's only job is to test your SerpApi key.

print("--- Starting SerpApi Test ---")

# 1. Load the secret keys from your .env file
load_dotenv()
SERPAPI_API_KEY = os.environ.get('SERPAPI_API_KEY')

# 2. Check if the key was loaded correctly
if not SERPAPI_API_KEY:
    print("\nFATAL ERROR: Could not find SERPAPI_API_KEY in your .env file.")
    print("Please make sure your .env file exists and the key is set correctly.")
else:
    print("Successfully loaded SERPAPI_API_KEY from .env file.")
    
    # 3. Try to run a search
    try:
        print("\nAttempting to connect to SerpApi and run a search...")
        search = SerpAPIWrapper() # This will automatically use the key from the environment
        results = search.run("Weather in New York")
        
        # 4. Check the results
        if "error" in results.lower():
            print("\nTEST FAILED: SerpApi returned an error message.")
            print("---------------------------------------------")
            print(f"Error Details: {results}")
            print("---------------------------------------------")
            print("This usually means your API key is invalid or your free searches have run out.")
        else:
            print("\nTEST SUCCESSFUL! SerpApi connection is working.")
            print("---------------------------------------------")
            print("Received a valid response:")
            print(results[:200] + "...") # Print the first 200 characters of the result
            print("---------------------------------------------")

    except Exception as e:
        print(f"\nTEST FAILED: The program crashed with an exception.")
        print("---------------------------------------------")
        print(f"Exception Details: {e}")
        print("---------------------------------------------")
        print("This often happens if the API key is completely wrong or missing.")

print("\n--- SerpApi Test Finished ---")