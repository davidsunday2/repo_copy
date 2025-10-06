import os
from dotenv import load_dotenv
from pinecone import Pinecone, ServerlessSpec

# This script's only job is to test your Pinecone connection and configuration.

print("--- Starting Pinecone Test ---")

# 1. Load the secret keys from your .env file
load_dotenv()
PINECONE_API_KEY = os.environ.get('PINECONE_API_KEY')
PINECONE_INDEX_NAME = "niw-mvp-index-test" # Use a dedicated test index name

# 2. Check if the key was loaded correctly
if not PINECONE_API_KEY:
    print("\nFATAL ERROR: Could not find PINECONE_API_KEY in your .env file.")
else:
    print(f"Successfully loaded PINECONE_API_KEY from .env file.")
    
    # 3. Try to initialize the client and connect
    try:
        print("\nAttempting to connect to Pinecone...")
        pc = Pinecone(api_key=PINECONE_API_KEY)
        print("--- Successfully initialized Pinecone client.")

        # 4. Check for and delete any old test index
        if PINECONE_INDEX_NAME in [index.name for index in pc.list_indexes()]:
            print(f"--- Found old test index, deleting it...")
            pc.delete_index(PINECONE_INDEX_NAME)
            print("--- Old test index deleted.")

        # 5. Try to create a new index
        print(f"--- Attempting to create new index '{PINECONE_INDEX_NAME}'...")
        pc.create_index(
            name=PINECONE_INDEX_NAME,
            dimension=1536,
            metric='cosine',
            # IMPORTANT: Confirm this cloud and region in your Pinecone dashboard
            spec=ServerlessSpec(cloud='aws', region='us-east-1') 
        )
        print("--- Successfully created new index.")
        
        # 6. Try to delete the index to clean up
        print("--- Attempting to delete test index for cleanup...")
        pc.delete_index(PINECONE_INDEX_NAME)
        print("--- Successfully deleted test index.")
        
        print("\nTEST SUCCESSFUL! Your Pinecone API key and configuration are correct.")

    except Exception as e:
        print(f"\nTEST FAILED: The program crashed with an exception.")
        print("---------------------------------------------")
        print(f"Exception Details: {e}")
        print("---------------------------------------------")
        print("Check your API key, index name, and especially the 'cloud' and 'region' in the ServerlessSpec.")

print("\n--- Pinecone Test Finished ---")