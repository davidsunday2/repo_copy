#!/usr/bin/env python3
"""
Test Pinecone v5 API specifically to identify any connection issues.
"""

import os
from dotenv import load_dotenv
from pinecone import Pinecone, ServerlessSpec

# Load environment variables
load_dotenv()

PINECONE_API_KEY = os.environ.get('PINECONE_API_KEY')
PINECONE_INDEX_NAME = "test-index-v5"

def test_pinecone_v5():
    """Test Pinecone v5 API functionality"""
    
    print("Testing Pinecone v5 API...")
    
    if not PINECONE_API_KEY:
        print("❌ PINECONE_API_KEY not found in environment")
        return False
    
    print(f"✅ API key loaded: {PINECONE_API_KEY[:10]}...")
    
    try:
        # Initialize client
        pc = Pinecone(api_key=PINECONE_API_KEY)
        print("✅ Pinecone client initialized")
        
        # List existing indexes
        indexes = pc.list_indexes()
        print(f"✅ Listed indexes: {indexes}")
        
        # Check if our test index exists
        existing_names = []
        if hasattr(indexes, 'indexes'):
            existing_names = [idx.name for idx in indexes.indexes]
        else:
            # Try different attribute names
            if hasattr(indexes, 'names'):
                existing_names = indexes.names
            elif isinstance(indexes, list):
                existing_names = [idx.name if hasattr(idx, 'name') else str(idx) for idx in indexes]
        
        print(f"✅ Existing index names: {existing_names}")
        
        # Clean up test index if it exists
        if PINECONE_INDEX_NAME in existing_names:
            print(f"🧹 Deleting existing test index: {PINECONE_INDEX_NAME}")
            pc.delete_index(PINECONE_INDEX_NAME)
        
        # Create test index
        print(f"🔨 Creating test index: {PINECONE_INDEX_NAME}")
        pc.create_index(
            name=PINECONE_INDEX_NAME,
            dimension=1536,
            metric='cosine',
            spec=ServerlessSpec(cloud='aws', region='us-east-1')
        )
        print("✅ Test index created successfully")
        
        # Clean up
        print("🧹 Cleaning up test index...")
        pc.delete_index(PINECONE_INDEX_NAME)
        print("✅ Test index deleted successfully")
        
        print("🎉 All Pinecone v5 tests passed!")
        return True
        
    except Exception as e:
        print(f"❌ Error testing Pinecone: {e}")
        print(f"Error type: {type(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    success = test_pinecone_v5()
    if success:
        print("\n✅ Pinecone is working correctly!")
    else:
        print("\n❌ Pinecone test failed - check the errors above")
