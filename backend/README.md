<img width="1024" height="1024" alt="image" src="https://github.com/user-attachments/assets/51c7e65b-68fc-45da-b610-29d9809c6783" />



# CurriculumCatalyst - Full Stack Application
CurriculumCatalyst is an AI-driven platform that empowers universities to design curricula aligned with real-world job market demands. Harnessing real-time labor market data, advanced Natural Language Processing (NLP), and Large Language Models (LLMs), it enables educators to continuously evaluate and enhance academic programs, ensuring graduates are job-ready for the evolving workforce.

##  Key Features

- **Job Market Scraper**: Ingests and analyzes thousands of U.S. job descriptions from major online platforms.
- **NLP & LLM Skill Extraction**: Uses advanced NLP and LLMs to identify, cluster, and quantify high-demand skills and tools.
- **Syllabus Analyzer**: Parses university syllabi, extracting learning outcomes and mapping content to skills.
- **Semantic Gap Analysis**: Performs automated, quantitative mapping to reveal misalignments between curriculum and industry needs.
- **Actionable Reporting**: Generates a Quantitative Gap Analysis Report highlighting specific curriculum gaps.
- **AI-Driven Recommendations**: Utilizes LLMs to provide tailored, industry-aligned curriculum enhancements, including sample case studies and project assignments.

---

## 🔍 Background & Motivation

In today’s rapidly evolving job market, higher education institutions must ensure their graduates possess not only foundational knowledge but also job-ready skills. Traditional curriculum design often lags behind industry needs, risking a growing “skills gap.” CurriculumCatalyst introduces a transparent, data-informed approach, leveraging LLMs and NLP to tightly couple academic learning outcomes with current labor market realities, ensuring program relevance and impact.

---

## 💡 Impact & Applications

1. **Faculty Empowerment**
   - Data-driven insights highlight specific areas for curriculum improvement.
   - Actionable, evidence-based reports enhance program reviews.

2. **Student Success**
   - Ensures graduates acquire in-demand, marketable skills.
   - Promotes lifelong employability and career resilience.

3. **Institutional Advantage**
   - Positions universities as innovative and responsive to employer needs.
   - Supports accreditation and continuous improvement.

4. **Industry Partnership**
   - Bridges the gap between academia and employers.
   - Facilitates co-creation of project-based, industry-aligned learning experiences.

---

## 🔧 Technology Stack

- **Python**: Core programming language
- **Pandas / NumPy**: Data ingestion and manipulation
- **spaCy / NLTK**: Natural Language Processing for skill extraction
- **scikit-learn**: Semantic mapping and gap analysis algorithms
- **OpenAI / Llama / other LLMs**: Curriculum mapping, recommendation generation
- **Streamlit / Dash**: Interactive dashboard for results visualization
- **BeautifulSoup / Selenium**: Web scraping of job postings
- **Jupyter Notebook**: Prototyping and exploratory analysis

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- pip (Python package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/davidsunday2/CurriculumCatalyst.git
cd CurriculumCatalyst

# (Recommended) Set up a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Usage

#### 1. Scrape Job Market Data

```python
from curriculumcatalyst.job_scraper import JobScraper

scraper = JobScraper()
job_data = scraper.scrape_sites(['indeed', 'linkedin'], keywords=['data scientist', 'software engineer'])
```

#### 2. Analyze Syllabus Documents

```python
from curriculumcatalyst.syllabus_parser import SyllabusParser

parser = SyllabusParser()
syllabus_data = parser.parse_folder('path/to/syllabi/')
```

#### 3. Run Gap Analysis

```python
from curriculumcatalyst.gap_analyzer import GapAnalyzer

analyzer = GapAnalyzer(job_data, syllabus_data)
gap_report = analyzer.generate_report()
print(gap_report)
```

#### 4. Generate Curriculum Recommendations (via LLM)

```python
from curriculumcatalyst.llm_recommender import LLMRecommender

recommender = LLMRecommender()
recommendations = recommender.suggest_enhancements(gap_report)
for rec in recommendations:
    print(rec)
```

---

## 📊 Sample Output

### Quantitative Gap Analysis Report

```
Skill                | Industry Demand (%) | Curriculum Coverage (%) | Gap (%)
---------------------|--------------------|------------------------|--------
Python Programming   | 82                 | 60                     | +22
Cloud Computing      | 53                 | 10                     | +43
Data Visualization   | 67                 | 40                     | +27
Machine Learning     | 74                 | 45                     | +29
```

### Example LLM-Powered Recommendation

> **Add a hands-on cloud computing module:**  
> *Draft a project-based assignment (generated by LLM) requiring students to deploy a web application using AWS or Azure, covering core cloud concepts and tools.*

---

## 📈 Dashboard

The interactive dashboard visualizes skill demand, curriculum coverage, and gap trends, providing faculty with intuitive controls to explore LLM-powered recommendations and track progress.

![Dashboard Screenshot](Images/dashboard_sample.png)

---

## 🧠 Research Foundation

CurriculumCatalyst builds upon established research in:
- Labor market analytics and employability modeling
- NLP and LLMs for skill extraction and curriculum mapping
- Educational data mining and continuous improvement

---

## 👤 Author

- **David Sunday** - [GitHub Profile](https://github.com/davidsunday2)

---

## 🙏 Acknowledgments

- Data providers: U.S. Bureau of Labor Statistics, major job boards (Indeed, LinkedIn)
- Open-source contributors to NLP, LLM, and educational technology tools
- Faculty advisors and curriculum partners

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

