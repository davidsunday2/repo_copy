import os
import logging
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.vectorstores import Pinecone as LangChainPinecone
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.prompts import ChatPromptTemplate
from langchain.schema.runnable import RunnablePassthrough
from langchain.schema.output_parser import StrOutputParser
from langchain_community.utilities import SerpAPIWrapper
from pinecone import Pinecone, ServerlessSpec

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- INITIALIZATION ---
load_dotenv()

# Validate required environment variables
PINECONE_API_KEY = os.environ.get('PINECONE_API_KEY')
OPENAI_API_KEY = os.environ.get('OPENAI_API_KEY')
SERPAPI_API_KEY = os.environ.get('SERPAPI_API_KEY')

if not PINECONE_API_KEY:
    raise ValueError("PINECONE_API_KEY environment variable is required. Please check your .env file.")
if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY environment variable is required. Please check your .env file.")
if not SERPAPI_API_KEY:
    raise ValueError("SERPAPI_API_KEY environment variable is required. Please check your .env file.")

PINECONE_INDEX_NAME = "niw-mvp-index"  # Name your Pinecone index

# Initialize Pinecone v3 client
pc = Pinecone(api_key=PINECONE_API_KEY)

# Initialize LangChain components
# Using the faster model to prevent timeouts during the demo
embeddings = OpenAIEmbeddings()
llm = ChatOpenAI(model_name="gpt-3.5-turbo", temperature=0.3)

def process_and_analyze(syllabus_path: str, job_query: str):
    """
    Main function to perform the entire RAG pipeline and analysis using Pinecone v3.
    """
    # --- 1. Scrape live job postings using SerpApi ---
    logger.info("Step 1: Scraping live job postings...")
    try:
        search = SerpAPIWrapper()
        # Optimization: Scrape only 5 jobs to keep the demo fast
        job_results_text = search.run(f"site:linkedin.com/jobs {job_query}, num=5")
        if not job_results_text or "error" in job_results_text.lower():
            raise ValueError(f"SerpApi returned an error or no results: {job_results_text}")
        logger.info("Successfully scraped job data.")
    except Exception as e:
        logger.error(f"FATAL ERROR during SerpApi call: {e}")
        raise e

    # --- 2. Load and split documents ---
    logger.info("Step 2: Loading and splitting documents...")
    syllabus_loader = PyPDFLoader(syllabus_path)
    syllabus_docs = syllabus_loader.load()
    
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    job_docs_split = text_splitter.create_documents([job_results_text])
    syllabus_docs_split = text_splitter.split_documents(syllabus_docs)
    
    syllabus_content = " ".join([doc.page_content for doc in syllabus_docs_split])

    # --- 3. Embed and store job data in Pinecone (our knowledge base) ---
    logger.info("Step 3: Setting up Pinecone index...")
    
    # Check if index exists and delete if it does
    try:
        existing_indexes = pc.list_indexes()
        index_names = [idx.name for idx in existing_indexes.indexes] if hasattr(existing_indexes, 'indexes') else []
        
        if PINECONE_INDEX_NAME in index_names:
            logger.info(f"Deleting existing index: {PINECONE_INDEX_NAME}")
            pc.delete_index(PINECONE_INDEX_NAME)
    except Exception as e:
        logger.warning(f"Error checking existing indexes: {e}")
    
    logger.info(f"Creating new index: {PINECONE_INDEX_NAME}")
    try:
        pc.create_index(
            name=PINECONE_INDEX_NAME,
            dimension=1536,
            metric='cosine',
            spec=ServerlessSpec(cloud='aws', region='us-east-1')
        )
        # Wait a moment for index to be ready
        import time
        time.sleep(10)
    except Exception as e:
        logger.error(f"Error creating index: {e}")
        raise e
    
    logger.info("Embedding and storing job data in Pinecone...")
    try:
        vectorstore = LangChainPinecone.from_documents(
            job_docs_split, embeddings, index_name=PINECONE_INDEX_NAME
        )
        retriever = vectorstore.as_retriever()
    except Exception as e:
        logger.error(f"Error creating vectorstore: {e}")
        raise e
    
    # --- 4. The RAG Chain for Analysis ---
    logger.info("Step 4: Running RAG chain for analysis...")

    gap_analysis_template = """
    You are an expert curriculum design consultant. Your task is to identify skill gaps.
    CONTEXT from relevant job descriptions: {context}
    Provided Syllabus Content: {syllabus}
    Based on the job descriptions, identify the top 3-5 specific technical skills or tools
    that are in high demand but are missing or underrepresented in the provided syllabus.
    Format your answer as a simple comma-separated list.
    EXAMPLE: Python, SQL, AWS, Tableau, Power BI
    """
    gap_prompt = ChatPromptTemplate.from_template(gap_analysis_template)
    
    recommendation_template = """
    You are an expert curriculum design consultant writing a recommendation for a professor.
    Identified Skill Gaps: {gaps}
    Based *only* on the most significant skill gap from the list above, generate a concrete,
    actionable project recommendation for the professor to add to their course.
    The project should be creative and directly teach the missing skill.
    Format the output in Markdown.
    """
    rec_prompt = ChatPromptTemplate.from_template(recommendation_template)

    gap_chain = (
        {"context": retriever, "syllabus": RunnablePassthrough()}
        | gap_prompt | llm | StrOutputParser()
    )
    identified_gaps = gap_chain.invoke(syllabus_content)
    
    recommendation_chain = rec_prompt | llm | StrOutputParser()
    project_recommendation = recommendation_chain.invoke({"gaps": identified_gaps})

    # --- 5. Format the output as JSON for the frontend ---
    logger.info("Step 5: Formatting output...")
    skill_gaps_list = [skill.strip() for skill in identified_gaps.split(',')]
    
    output = {
        "skill_gaps": skill_gaps_list,
        "project_recommendation": project_recommendation,
    }
    
    # --- 6. Clean up the temporary index ---
    logger.info("Step 6: Cleaning up Pinecone index...")
    try:
        pc.delete_index(PINECONE_INDEX_NAME)
        logger.info("Successfully deleted Pinecone index.")
    except Exception as e:
        logger.warning(f"Error deleting Pinecone index, please delete it manually: {e}")
    
    return output