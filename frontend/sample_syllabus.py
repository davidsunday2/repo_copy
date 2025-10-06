#!/usr/bin/env python3
"""
Generate a sample course syllabus PDF for testing the NIW MVP application.
This creates a realistic Data Science course syllabus that can be used to test
the gap analysis functionality.
"""

from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
import os

def create_sample_syllabus():
    """Create a sample Data Science course syllabus PDF"""
    
    # Create the PDF file
    filename = "Sample_Data_Science_Syllabus.pdf"
    doc = SimpleDocTemplate(filename, pagesize=letter, topMargin=1*inch)
    
    # Get styles
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=16,
        spaceAfter=30,
        alignment=1  # Center alignment
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        spaceAfter=12,
        textColor=colors.darkblue
    )
    
    # Build the content
    story = []
    
    # Title
    story.append(Paragraph("DATA SCIENCE FUNDAMENTALS", title_style))
    story.append(Paragraph("CS 485 - Fall 2024", styles['Normal']))
    story.append(Paragraph("University of Technology", styles['Normal']))
    story.append(Spacer(1, 20))
    
    # Course Information
    course_info = [
        ["Instructor:", "Dr. Sarah Johnson"],
        ["Email:", "s.johnson@university.edu"],
        ["Credits:", "3 Credit Hours"],
        ["Prerequisites:", "Statistics 101, Programming Fundamentals"],
        ["Meeting Time:", "MWF 10:00-11:00 AM"]
    ]
    
    course_table = Table(course_info, colWidths=[1.5*inch, 3*inch])
    course_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(course_table)
    story.append(Spacer(1, 20))
    
    # Course Description
    story.append(Paragraph("COURSE DESCRIPTION", heading_style))
    description = """
    This course provides an introduction to data science concepts and methodologies. 
    Students will learn fundamental statistical concepts, basic programming skills, 
    and introductory data analysis techniques. The course emphasizes hands-on 
    experience with real datasets and practical problem-solving approaches.
    """
    story.append(Paragraph(description, styles['Normal']))
    story.append(Spacer(1, 15))
    
    # Learning Objectives
    story.append(Paragraph("LEARNING OBJECTIVES", heading_style))
    objectives = """
    Upon completion of this course, students will be able to:
    <br/>• Understand basic statistical concepts and descriptive analytics
    <br/>• Write simple programs in R for data manipulation
    <br/>• Create basic visualizations using Excel and R
    <br/>• Perform exploratory data analysis on small datasets
    <br/>• Apply fundamental research methodologies
    <br/>• Present findings using PowerPoint presentations
    """
    story.append(Paragraph(objectives, styles['Normal']))
    story.append(Spacer(1, 15))
    
    # Weekly Schedule
    story.append(Paragraph("WEEKLY SCHEDULE", heading_style))
    
    schedule_data = [
        ["Week", "Topic", "Tools/Software"],
        ["1-2", "Introduction to Data & Statistics", "Excel, Calculator"],
        ["3-4", "Basic R Programming", "R, RStudio"],
        ["5-6", "Data Collection Methods", "Survey Tools, Excel"],
        ["7-8", "Descriptive Statistics", "R, Excel"],
        ["9-10", "Basic Data Visualization", "R (ggplot2), Excel Charts"],
        ["11-12", "Introduction to Correlation", "R, Excel"],
        ["13-14", "Research Design Principles", "Academic Papers"],
        ["15-16", "Final Projects & Presentations", "PowerPoint, R"]
    ]
    
    schedule_table = Table(schedule_data, colWidths=[0.8*inch, 2.5*inch, 2*inch])
    schedule_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(schedule_table)
    story.append(Spacer(1, 15))
    
    # Required Software
    story.append(Paragraph("REQUIRED SOFTWARE & TOOLS", heading_style))
    software_list = """
    • Microsoft Excel (for basic data manipulation and charts)
    <br/>• R Programming Language (version 4.0 or higher)
    <br/>• RStudio IDE (free version)
    <br/>• PowerPoint (for presentations)
    <br/>• Calculator (scientific calculator acceptable)
    """
    story.append(Paragraph(software_list, styles['Normal']))
    story.append(Spacer(1, 15))
    
    # Assignments
    story.append(Paragraph("MAJOR ASSIGNMENTS", heading_style))
    assignments = """
    <b>Assignment 1:</b> Excel Data Analysis (Week 4)
    <br/>Students will analyze a provided dataset using Excel functions and create basic charts.
    <br/><br/>
    <b>Assignment 2:</b> R Programming Exercises (Week 8)
    <br/>Complete a series of R programming tasks involving data manipulation and basic statistics.
    <br/><br/>
    <b>Assignment 3:</b> Research Proposal (Week 12)
    <br/>Write a 5-page research proposal including methodology and expected outcomes.
    <br/><br/>
    <b>Final Project:</b> Mini Data Analysis (Week 15-16)
    <br/>Conduct a complete analysis of a chosen dataset using R and present findings in PowerPoint.
    """
    story.append(Paragraph(assignments, styles['Normal']))
    story.append(Spacer(1, 15))
    
    # Grading
    story.append(Paragraph("GRADING BREAKDOWN", heading_style))
    grading_data = [
        ["Component", "Percentage"],
        ["Participation & Attendance", "15%"],
        ["Assignment 1 (Excel)", "20%"],
        ["Assignment 2 (R Programming)", "20%"],
        ["Assignment 3 (Research Proposal)", "20%"],
        ["Final Project", "25%"]
    ]
    
    grading_table = Table(grading_data, colWidths=[2.5*inch, 1.5*inch])
    grading_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(grading_table)
    
    # Build the PDF
    doc.build(story)
    print(f"Sample syllabus created: {filename}")
    return filename

if __name__ == "__main__":
    # Check if reportlab is installed
    try:
        create_sample_syllabus()
        print("✅ Sample syllabus PDF generated successfully!")
        print("📄 File: Sample_Data_Science_Syllabus.pdf")
        print("🎯 This syllabus is intentionally basic to demonstrate gap analysis.")
        print("💡 Expected gaps: Python, SQL, Machine Learning, Cloud platforms, etc.")
    except ImportError as e:
        print("❌ Error: reportlab library not installed")
        print("💡 Install it with: pip install reportlab")
        print(f"Details: {e}")
