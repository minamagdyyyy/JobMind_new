"""
CV Builder Backend for JobMind
Handles CV template management, data input, and PDF generation
"""

import os
import json
from datetime import datetime
from flask import Blueprint, request, jsonify, send_file
from flask_cors import cross_origin
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
import tempfile

cv_builder_bp = Blueprint('cv_builder', __name__)

class CVBuilder:
    def __init__(self):
        self.templates = {
            'professional': {
                'name': 'Professional',
                'description': 'Perfect for corporate and business professionals',
                'color_scheme': {'primary': '#2563eb', 'secondary': '#64748b', 'accent': '#f1f5f9'},
                'layout': 'two_column',
                'features': ['ATS Optimized', 'Professional Design', 'Easy to Edit']
            },
            'creative': {
                'name': 'Creative',
                'description': 'Ideal for designers and creative professionals',
                'color_scheme': {'primary': '#7c3aed', 'secondary': '#a855f7', 'accent': '#f3e8ff'},
                'layout': 'single_column',
                'features': ['Customizable', 'Professional Design', 'Multi-language']
            },
            'modern': {
                'name': 'Modern',
                'description': 'Contemporary design for tech professionals',
                'color_scheme': {'primary': '#059669', 'secondary': '#10b981', 'accent': '#ecfdf5'},
                'layout': 'two_column',
                'features': ['Mobile Ready', 'ATS Optimized', 'Easy to Edit']
            },
            'classic': {
                'name': 'Classic',
                'description': 'Traditional format for conservative industries',
                'color_scheme': {'primary': '#374151', 'secondary': '#6b7280', 'accent': '#f9fafb'},
                'layout': 'single_column',
                'features': ['ATS Optimized', 'Professional Design', 'Multi-language']
            },
            'minimalist': {
                'name': 'Minimalist',
                'description': 'Clean and simple design that stands out',
                'color_scheme': {'primary': '#4f46e5', 'secondary': '#818cf8', 'accent': '#eef2ff'},
                'layout': 'single_column',
                'features': ['Easy to Edit', 'Mobile Ready', 'ATS Optimized']
            },
            'executive': {
                'name': 'Executive',
                'description': 'Premium design for senior-level positions',
                'color_scheme': {'primary': '#dc2626', 'secondary': '#ef4444', 'accent': '#fef2f2'},
                'layout': 'two_column',
                'features': ['Professional Design', 'Customizable', 'Multi-language']
            }
        }
    
    def get_templates(self):
        """Get all available CV templates"""
        return self.templates
    
    def validate_cv_data(self, cv_data):
        """Validate CV data structure"""
        required_fields = ['personal_info', 'template_id']
        
        for field in required_fields:
            if field not in cv_data:
                return False, f"Missing required field: {field}"
        
        # Validate personal info
        personal_required = ['full_name', 'email']
        for field in personal_required:
            if field not in cv_data['personal_info']:
                return False, f"Missing personal info field: {field}"
        
        return True, "Valid"
    
    def generate_pdf_cv(self, cv_data, template_id):
        """Generate PDF CV based on template and data"""
        try:
            # Create temporary file
            temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.pdf')
            temp_filename = temp_file.name
            temp_file.close()
            
            # Create PDF document
            doc = SimpleDocTemplate(temp_filename, pagesize=A4, 
                                  rightMargin=72, leftMargin=72, 
                                  topMargin=72, bottomMargin=18)
            
            # Get template configuration
            template_config = self.templates.get(template_id, self.templates['professional'])
            
            # Build PDF content
            story = []
            styles = getSampleStyleSheet()
            
            # Custom styles based on template
            primary_color = colors.HexColor(template_config['color_scheme']['primary'])
            
            # Title style
            title_style = ParagraphStyle(
                'CustomTitle',
                parent=styles['Heading1'],
                fontSize=24,
                spaceAfter=30,
                textColor=primary_color,
                alignment=TA_CENTER
            )
            
            # Header style
            header_style = ParagraphStyle(
                'CustomHeader',
                parent=styles['Heading2'],
                fontSize=16,
                spaceAfter=12,
                textColor=primary_color,
                borderWidth=1,
                borderColor=primary_color,
                borderPadding=5
            )
            
            # Add personal information
            personal_info = cv_data['personal_info']
            story.append(Paragraph(personal_info['full_name'], title_style))
            
            # Contact information
            contact_info = []
            if 'email' in personal_info:
                contact_info.append(f"Email: {personal_info['email']}")
            if 'phone' in personal_info:
                contact_info.append(f"Phone: {personal_info['phone']}")
            if 'location' in personal_info:
                contact_info.append(f"Location: {personal_info['location']}")
            
            if contact_info:
                contact_text = " | ".join(contact_info)
                story.append(Paragraph(contact_text, styles['Normal']))
                story.append(Spacer(1, 20))
            
            # Professional Summary
            if 'summary' in cv_data and cv_data['summary']:
                story.append(Paragraph("Professional Summary", header_style))
                story.append(Paragraph(cv_data['summary'], styles['Normal']))
                story.append(Spacer(1, 15))
            
            # Work Experience
            if 'experience' in cv_data and cv_data['experience']:
                story.append(Paragraph("Work Experience", header_style))
                for exp in cv_data['experience']:
                    # Job title and company
                    job_title = f"<b>{exp.get('position', 'Position')}</b> at {exp.get('company', 'Company')}"
                    story.append(Paragraph(job_title, styles['Normal']))
                    
                    # Duration
                    if 'start_date' in exp or 'end_date' in exp:
                        duration = f"{exp.get('start_date', '')} - {exp.get('end_date', 'Present')}"
                        story.append(Paragraph(duration, styles['Normal']))
                    
                    # Description
                    if 'description' in exp:
                        story.append(Paragraph(exp['description'], styles['Normal']))
                    
                    story.append(Spacer(1, 10))
                
                story.append(Spacer(1, 15))
            
            # Education
            if 'education' in cv_data and cv_data['education']:
                story.append(Paragraph("Education", header_style))
                for edu in cv_data['education']:
                    # Degree and institution
                    degree_info = f"<b>{edu.get('degree', 'Degree')}</b> - {edu.get('institution', 'Institution')}"
                    story.append(Paragraph(degree_info, styles['Normal']))
                    
                    # Year
                    if 'year' in edu:
                        story.append(Paragraph(f"Year: {edu['year']}", styles['Normal']))
                    
                    # GPA or additional info
                    if 'gpa' in edu:
                        story.append(Paragraph(f"GPA: {edu['gpa']}", styles['Normal']))
                    
                    story.append(Spacer(1, 10))
                
                story.append(Spacer(1, 15))
            
            # Skills
            if 'skills' in cv_data and cv_data['skills']:
                story.append(Paragraph("Skills", header_style))
                
                if isinstance(cv_data['skills'], list):
                    skills_text = ", ".join(cv_data['skills'])
                else:
                    skills_text = cv_data['skills']
                
                story.append(Paragraph(skills_text, styles['Normal']))
                story.append(Spacer(1, 15))
            
            # Languages
            if 'languages' in cv_data and cv_data['languages']:
                story.append(Paragraph("Languages", header_style))
                
                if isinstance(cv_data['languages'], list):
                    for lang in cv_data['languages']:
                        if isinstance(lang, dict):
                            lang_text = f"{lang.get('language', '')} - {lang.get('proficiency', '')}"
                        else:
                            lang_text = str(lang)
                        story.append(Paragraph(lang_text, styles['Normal']))
                else:
                    story.append(Paragraph(cv_data['languages'], styles['Normal']))
                
                story.append(Spacer(1, 15))
            
            # Certifications
            if 'certifications' in cv_data and cv_data['certifications']:
                story.append(Paragraph("Certifications", header_style))
                
                if isinstance(cv_data['certifications'], list):
                    for cert in cv_data['certifications']:
                        if isinstance(cert, dict):
                            cert_text = f"<b>{cert.get('name', '')}</b> - {cert.get('issuer', '')}"
                            if 'date' in cert:
                                cert_text += f" ({cert['date']})"
                        else:
                            cert_text = str(cert)
                        story.append(Paragraph(cert_text, styles['Normal']))
                else:
                    story.append(Paragraph(cv_data['certifications'], styles['Normal']))
            
            # Build PDF
            doc.build(story)
            
            return temp_filename, None
            
        except Exception as e:
            return None, str(e)
    
    def get_cv_templates_with_previews(self):
        """Get templates with preview information"""
        templates_with_previews = {}
        
        for template_id, template_data in self.templates.items():
            templates_with_previews[template_id] = {
                **template_data,
                'preview_url': f'/api/cv-builder/template-preview/{template_id}',
                'sample_data': self.get_sample_cv_data()
            }
        
        return templates_with_previews
    
    def get_sample_cv_data(self):
        """Get sample CV data for previews"""
        return {
            'personal_info': {
                'full_name': 'John Doe',
                'email': 'john.doe@example.com',
                'phone': '+1 (555) 123-4567',
                'location': 'New York, NY'
            },
            'summary': 'Experienced software engineer with 5+ years of experience in full-stack development. Proven track record of delivering high-quality applications and leading development teams.',
            'experience': [
                {
                    'position': 'Senior Software Engineer',
                    'company': 'Tech Corp',
                    'start_date': '2020',
                    'end_date': 'Present',
                    'description': 'Led development of web applications using React and Node.js. Managed a team of 4 developers and improved system performance by 40%.'
                },
                {
                    'position': 'Software Engineer',
                    'company': 'StartupXYZ',
                    'start_date': '2018',
                    'end_date': '2020',
                    'description': 'Developed and maintained multiple web applications. Collaborated with cross-functional teams to deliver features on time.'
                }
            ],
            'education': [
                {
                    'degree': 'Bachelor of Science in Computer Science',
                    'institution': 'University of Technology',
                    'year': '2018',
                    'gpa': '3.8/4.0'
                }
            ],
            'skills': ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS'],
            'languages': [
                {'language': 'English', 'proficiency': 'Native'},
                {'language': 'Spanish', 'proficiency': 'Intermediate'}
            ],
            'certifications': [
                {
                    'name': 'AWS Certified Developer',
                    'issuer': 'Amazon Web Services',
                    'date': '2021'
                }
            ]
        }

# Initialize CV Builder
cv_builder = CVBuilder()

@cv_builder_bp.route('/templates', methods=['GET'])
@cross_origin()
def get_templates():
    """Get all available CV templates"""
    try:
        templates = cv_builder.get_cv_templates_with_previews()
        return jsonify({
            'success': True,
            'templates': templates
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@cv_builder_bp.route('/template-preview/<template_id>', methods=['GET'])
@cross_origin()
def get_template_preview(template_id):
    """Get template preview as PDF"""
    try:
        if template_id not in cv_builder.templates:
            return jsonify({
                'success': False,
                'error': 'Template not found'
            }), 404
        
        # Generate preview with sample data
        sample_data = cv_builder.get_sample_cv_data()
        sample_data['template_id'] = template_id
        
        pdf_path, error = cv_builder.generate_pdf_cv(sample_data, template_id)
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 500
        
        return send_file(pdf_path, as_attachment=True, 
                        download_name=f'{template_id}_preview.pdf',
                        mimetype='application/pdf')
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@cv_builder_bp.route('/generate-cv', methods=['POST'])
@cross_origin()
def generate_cv():
    """Generate CV PDF from user data"""
    try:
        data = request.get_json()
        
        # Validate data
        is_valid, validation_message = cv_builder.validate_cv_data(data)
        if not is_valid:
            return jsonify({
                'success': False,
                'error': validation_message
            }), 400
        
        template_id = data.get('template_id', 'professional')
        
        # Generate PDF
        pdf_path, error = cv_builder.generate_pdf_cv(data, template_id)
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 500
        
        # Generate filename
        user_name = data['personal_info'].get('full_name', 'CV').replace(' ', '_')
        filename = f"{user_name}_CV_{datetime.now().strftime('%Y%m%d')}.pdf"
        
        return send_file(pdf_path, as_attachment=True, 
                        download_name=filename,
                        mimetype='application/pdf')
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@cv_builder_bp.route('/save-cv-data', methods=['POST'])
@cross_origin()
def save_cv_data():
    """Save CV data for later editing"""
    try:
        data = request.get_json()
        
        # Validate data
        is_valid, validation_message = cv_builder.validate_cv_data(data)
        if not is_valid:
            return jsonify({
                'success': False,
                'error': validation_message
            }), 400
        
        # In a real application, save to database
        # For now, return success with generated ID
        cv_id = f"cv_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        return jsonify({
            'success': True,
            'cv_id': cv_id,
            'message': 'CV data saved successfully'
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@cv_builder_bp.route('/cv-form-fields', methods=['GET'])
@cross_origin()
def get_cv_form_fields():
    """Get CV form field structure"""
    try:
        form_fields = {
            'personal_info': {
                'title': 'Personal Information',
                'fields': [
                    {'name': 'full_name', 'type': 'text', 'label': 'Full Name', 'required': True},
                    {'name': 'email', 'type': 'email', 'label': 'Email Address', 'required': True},
                    {'name': 'phone', 'type': 'tel', 'label': 'Phone Number', 'required': False},
                    {'name': 'location', 'type': 'text', 'label': 'Location', 'required': False},
                    {'name': 'linkedin', 'type': 'url', 'label': 'LinkedIn Profile', 'required': False},
                    {'name': 'website', 'type': 'url', 'label': 'Personal Website', 'required': False}
                ]
            },
            'summary': {
                'title': 'Professional Summary',
                'type': 'textarea',
                'label': 'Professional Summary',
                'placeholder': 'Write a brief summary of your professional background and career objectives...',
                'required': False
            },
            'experience': {
                'title': 'Work Experience',
                'type': 'array',
                'fields': [
                    {'name': 'position', 'type': 'text', 'label': 'Job Title', 'required': True},
                    {'name': 'company', 'type': 'text', 'label': 'Company Name', 'required': True},
                    {'name': 'start_date', 'type': 'text', 'label': 'Start Date', 'required': True},
                    {'name': 'end_date', 'type': 'text', 'label': 'End Date (or Present)', 'required': True},
                    {'name': 'description', 'type': 'textarea', 'label': 'Job Description', 'required': False}
                ]
            },
            'education': {
                'title': 'Education',
                'type': 'array',
                'fields': [
                    {'name': 'degree', 'type': 'text', 'label': 'Degree', 'required': True},
                    {'name': 'institution', 'type': 'text', 'label': 'Institution', 'required': True},
                    {'name': 'year', 'type': 'text', 'label': 'Graduation Year', 'required': True},
                    {'name': 'gpa', 'type': 'text', 'label': 'GPA (optional)', 'required': False}
                ]
            },
            'skills': {
                'title': 'Skills',
                'type': 'tags',
                'label': 'Skills (comma-separated)',
                'placeholder': 'JavaScript, Python, Project Management, etc.',
                'required': False
            },
            'languages': {
                'title': 'Languages',
                'type': 'array',
                'fields': [
                    {'name': 'language', 'type': 'text', 'label': 'Language', 'required': True},
                    {'name': 'proficiency', 'type': 'select', 'label': 'Proficiency', 'required': True,
                     'options': ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic']}
                ]
            },
            'certifications': {
                'title': 'Certifications',
                'type': 'array',
                'fields': [
                    {'name': 'name', 'type': 'text', 'label': 'Certification Name', 'required': True},
                    {'name': 'issuer', 'type': 'text', 'label': 'Issuing Organization', 'required': True},
                    {'name': 'date', 'type': 'text', 'label': 'Date Obtained', 'required': False}
                ]
            }
        }
        
        return jsonify({
            'success': True,
            'form_fields': form_fields
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

