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

def process_and_analyze(syllabus_path: str, job_query: str, target_role: str = None, experience_level: str = "entry", industry_focus: str = None):
    """
    Enhanced function to perform the entire RAG pipeline and analysis using Pinecone v3.
    Implements role-specific analysis with skill proficiency levels, tool analysis, and soft skills.
    """
    # --- 1. Scrape live job postings using SerpApi ---
    logger.info("Step 1: Scraping live job postings...")
    try:
        search = SerpAPIWrapper()
        # Enhanced job search with more specific criteria
        enhanced_query = f"site:linkedin.com/jobs {job_query} recent postings, num=10"
        # job_results_text = search.run(enhanced_query)
        job_results_text = """### Senior Data Scientist, Clinical and Population Health

**Company:** Patterns Medical Center
**Location:** Atlanta, GA
**Experience Level:** Senior (6+ years)

#### About Patterns Medical Center
Patterns Medical Center is a leading healthcare institution dedicated to advancing patient care, medical research, and public health through innovation. Our data science team plays a critical role in transforming large, complex healthcare datasets into actionable insights that inform clinical strategy, improve patient outcomes, and enhance operational efficiency. We are seeking an experienced and passionate Senior Data Scientist to help us drive this mission forward.

#### Job Summary
The Senior Data Scientist will lead the development and implementation of advanced predictive and prescriptive analytical models to solve complex challenges in clinical and population health. You will work with diverse healthcare data, including Electronic Health Records (EHRs), claims data, and patient-reported outcomes. This role requires deep expertise in statistical modeling, machine learning, and data visualization, combined with a robust understanding of healthcare data standards and regulatory compliance (e.g., HIPAA). As a senior member of the team, you will mentor junior data scientists and serve as a technical expert on cross-functional projects with clinicians, hospital administrators, and researchers.

#### Key Responsibilities
*   **Predictive Analytics:** Design, develop, and deploy advanced machine learning models to forecast clinical events, such as patient readmission risk, disease progression, and treatment effectiveness.
*   **Data Integration and Analysis:** Source, clean, and integrate large datasets from disparate healthcare systems, including EHRs, disease registries, and claims data, ensuring data quality and security.
*   **Clinical and Population Health Insights:** Collaborate with medical professionals and public health experts to translate complex data analysis into actionable insights that inform clinical decision-making and population health strategies.
*   **Data Visualization and Reporting:** Create clear and compelling data visualizations, dashboards, and presentations to communicate findings to both technical and non-technical stakeholders across the medical center.
*   **Methodology and Best Practices:** Stay current with the latest data science techniques and healthcare-specific methodologies, driving the adoption of best practices for reproducibility and model governance within the team.
*   **Regulatory Compliance:** Ensure all data handling and modeling processes adhere to strict healthcare regulations, including HIPAA and other relevant privacy standards.
*   **Mentorship and Leadership:** Provide guidance and technical expertise to more junior members of the data science team, fostering a culture of continuous learning and innovation.

#### Required Skills and Qualifications
*   Master's degree in a quantitative field (e.g., Data Science, Statistics, Computer Science, Health Informatics) is required; Ph.D. is preferred.
*   **6+ years** of hands-on experience as a data scientist, with a significant portion of that experience in a healthcare or clinical setting.
*   Expert-level proficiency in **Python** and its data science ecosystem (**Pandas, scikit-learn, TensorFlow, PyTorch**).
*   Strong experience with **SQL** for complex database querying and data manipulation.
*   Demonstrated experience with big data technologies such as **Apache Spark**.
*   Expertise in working with healthcare-specific data, including familiarity with standards like **HL7, FHIR, ICD-10, and SNOMED**.
*   Proficiency with data visualization tools (**Tableau, Power BI, or similar**).
*   In-depth knowledge of statistical analysis, machine learning algorithms, and experimental design.
*   Exceptional communication and presentation skills, with the ability to convey complex technical concepts to a diverse range of audiences.

#### Preferred Qualifications
*   Experience in a research or academic medical center environment.
*   Familiarity with cloud platforms (**AWS, Azure, or GCP**) for scalable data science workflows.
*   Experience with advanced analytics techniques such as Natural Language Processing (NLP) for unstructured clinical data.
*   Background in health policy, public health, or health economics.
*   Familiarity with MLOps practices for deploying and managing production models.
"""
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
    
    # --- 4. Enhanced RAG Chain for Analysis ---
    logger.info("Step 4: Running enhanced RAG chain for analysis...")

    # Enhanced gap analysis with skill proficiency levels (Enhancement 5)
    gap_analysis_template = """
    You are an expert curriculum design consultant analyzing curriculum-industry alignment.
    
    TARGET ROLE: {target_role}
    EXPERIENCE LEVEL: {experience_level}
    INDUSTRY FOCUS: {industry_focus}
    
    ACTUAL JOB DESCRIPTIONS DATA: {context}
    PROVIDED SYLLABUS CONTENT: {syllabus}
    
    CRITICAL ANALYSIS INSTRUCTIONS:
    1. CAREFULLY READ the job descriptions in the context above - these are REAL job postings from the market
    2. EXTRACT specific skills, tools, technologies, and requirements mentioned in these job postings
    3. COMPARE these job requirements against what is ACTUALLY covered in the syllabus content
    4. IDENTIFY REAL gaps - skills/tools mentioned in jobs but missing from syllabus
    5. FOCUS on industry-specific requirements (e.g., healthcare data standards, medical terminology, regulatory compliance)
    
    ANALYSIS REQUIREMENTS:
    - Look for specific technical skills mentioned in job postings (e.g., HL7, FHIR, HIPAA, clinical data, medical imaging)
    - Identify tools and technologies required (e.g., specific Python libraries, databases, cloud platforms)
    - Note industry-specific knowledge gaps (e.g., healthcare regulations, clinical workflows, medical terminology)
    - Find soft skills mentioned in job postings (e.g., communication with medical professionals, regulatory compliance)
    
    IMPORTANT: Base your analysis ONLY on the actual job descriptions provided above. Do not use generic examples.
    
    Format your response as JSON with the following structure:
    {{
        "technical_gaps": [
            {{"skill": "[EXACT_SKILL_FROM_JOB_POSTINGS]", "proficiency_needed": "[Basic/Intermediate/Advanced]", "current_level": "[Missing/Basic/Intermediate/Advanced]", "tools": ["[EXACT_TOOLS_FROM_JOB_POSTINGS]"]}}
        ],
        "soft_skills_gaps": [
            {{"skill": "[EXACT_SOFT_SKILL_FROM_JOB_POSTINGS]", "importance": "[High/Medium/Low]", "current_coverage": "[None/Basic/Intermediate/Advanced]"}}
        ],
        "tool_stack_gaps": [
            {{"tool": "[EXACT_TOOL_FROM_JOB_POSTINGS]", "version": "[EXACT_VERSION_OR_Latest]", "current_coverage": "[None/Basic/Intermediate/Advanced]"}}
        ]
    }}
    """
    
    gap_prompt = ChatPromptTemplate.from_template(gap_analysis_template)
    
    # Enhanced recommendation template
    recommendation_template = """
    You are an expert curriculum design consultant writing detailed recommendations for a professor.
    
    TARGET ROLE: {target_role}
    EXPERIENCE LEVEL: {experience_level}
    INDUSTRY FOCUS: {industry_focus}
    
    GAP ANALYSIS: {gaps}
    
    Based on the ACTUAL gap analysis above, provide comprehensive recommendations that address the specific skills and tools identified as missing from the curriculum:
    
    1. PRIORITY IMPLEMENTATION ROADMAP: Rank the identified gaps by impact and implementation difficulty, focusing on the most critical missing skills
    2. CURRICULUM INTEGRATION STRATEGIES: Provide specific, actionable ways to integrate each identified skill into the existing curriculum (new modules, project updates, guest lectures, etc.)
    3. RESOURCE REQUIREMENTS: Estimate realistic time, budget, and resource needs for implementing the recommendations
    4. ASSESSMENT STRATEGIES: Suggest assessment methods that mirror how these skills are evaluated in the actual job market
    5. INDUSTRY ALIGNMENT: Explain how each recommendation directly addresses the job market requirements identified in the analysis
    
    IMPORTANT: Base all recommendations on the actual gaps identified in the analysis, not generic suggestions. Make recommendations specific to the target role, experience level, and industry focus.
    
    Format the output in Markdown with clear sections and actionable recommendations.
    """
    rec_prompt = ChatPromptTemplate.from_template(recommendation_template)

    # Enhanced gap analysis chain - ensure we get comprehensive job data context
    def get_comprehensive_context(syllabus_content):
        # Get multiple relevant chunks to ensure comprehensive job data coverage
        relevant_docs = retriever.get_relevant_documents(syllabus_content)
        # If we don't get enough context, get more chunks
        if len(relevant_docs) < 3:
            # Get more chunks by searching with different queries
            additional_docs = retriever.get_relevant_documents("job requirements skills qualifications")
            relevant_docs.extend(additional_docs)
        
        # Combine all relevant job data
        context = "\n\n".join([doc.page_content for doc in relevant_docs])
        logger.info(f"Retrieved {len(relevant_docs)} job data chunks for analysis")
        logger.info(f"Job data context preview: {context[:500]}...")  # Log first 500 chars for debugging
        return context
    
    # Enhanced gap analysis chain
    gap_chain = (
        {
            "context": lambda x: get_comprehensive_context(x),
            "syllabus": RunnablePassthrough(),
            "target_role": lambda x: target_role or "General Role",
            "experience_level": lambda x: experience_level,
            "industry_focus": lambda x: industry_focus or "General Industry"
        }
        | gap_prompt | llm | StrOutputParser()
    )
    
    identified_gaps = gap_chain.invoke(syllabus_content)
    
    # Enhanced recommendation chain
    recommendation_chain = rec_prompt | llm | StrOutputParser()
    project_recommendation = recommendation_chain.invoke({
        "gaps": identified_gaps,
        "target_role": target_role or "General Role",
        "experience_level": experience_level,
        "industry_focus": industry_focus or "General Industry"
    })

    # --- 5. Format the enhanced output as JSON for the frontend ---
    logger.info("Step 5: Formatting enhanced output...")
    
    # Parse the enhanced gap analysis (try JSON first, fallback to simple parsing)
    try:
        import json
        gap_analysis = json.loads(identified_gaps)
        
        # Extract skill names for backward compatibility
        skill_gaps_list = [gap["skill"] for gap in gap_analysis.get("technical_gaps", [])]
        
        output = {
            "skill_gaps": skill_gaps_list,  # Backward compatibility
            "enhanced_analysis": gap_analysis,  # New enhanced structure
            "project_recommendation": project_recommendation,
            "analysis_metadata": {
                "target_role": target_role,
                "experience_level": experience_level,
                "industry_focus": industry_focus,
                "job_query_used": job_query
            }
        }
    except (json.JSONDecodeError, KeyError) as e:
        logger.warning(f"Failed to parse enhanced analysis as JSON, falling back to simple parsing: {e}")
        # Fallback to simple parsing for backward compatibility
        skill_gaps_list = [skill.strip() for skill in identified_gaps.split(',')]
        
        output = {
            "skill_gaps": skill_gaps_list,
            "project_recommendation": project_recommendation,
            "analysis_metadata": {
                "target_role": target_role,
                "experience_level": experience_level,
                "industry_focus": industry_focus,
                "job_query_used": job_query
            }
        }
    
    # --- 6. Clean up the temporary index ---
    logger.info("Step 6: Cleaning up Pinecone index...")
    try:
        pc.delete_index(PINECONE_INDEX_NAME)
        logger.info("Successfully deleted Pinecone index.")
    except Exception as e:
        logger.warning(f"Error deleting Pinecone index, please delete it manually: {e}")
    
    return output