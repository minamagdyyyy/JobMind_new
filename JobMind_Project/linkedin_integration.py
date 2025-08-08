"""
LinkedIn Integration Module for JobMind
Handles LinkedIn OAuth, profile data, and job recommendations
"""

import os
import requests
import json
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify, session, redirect, url_for
from flask_cors import cross_origin
import urllib.parse

linkedin_bp = Blueprint('linkedin', __name__)

class LinkedInIntegration:
    def __init__(self):
        # LinkedIn OAuth Configuration
        self.client_id = os.getenv('LINKEDIN_CLIENT_ID', 'your_linkedin_client_id')
        self.client_secret = os.getenv('LINKEDIN_CLIENT_SECRET', 'your_linkedin_client_secret')
        self.redirect_uri = os.getenv('LINKEDIN_REDIRECT_URI', 'http://localhost:5000/api/linkedin/callback')
        
        # LinkedIn API URLs
        self.auth_url = 'https://www.linkedin.com/oauth/v2/authorization'
        self.token_url = 'https://www.linkedin.com/oauth/v2/accessToken'
        self.profile_url = 'https://api.linkedin.com/v2/people/~'
        self.email_url = 'https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))'
        
        # Scopes for LinkedIn API
        self.scopes = ['r_liteprofile', 'r_emailaddress']
        
        # Mock job data (since LinkedIn Job Search API requires special access)
        self.mock_jobs = [
            {
                'id': 'job_001',
                'title': 'Senior Software Engineer',
                'company': 'Tech Corp',
                'location': 'San Francisco, CA',
                'description': 'We are looking for a senior software engineer with 5+ years of experience...',
                'requirements': ['Python', 'React', 'AWS', 'Docker'],
                'salary_range': '$120,000 - $160,000',
                'posted_date': '2025-08-01',
                'job_type': 'Full-time',
                'experience_level': 'Senior',
                'industry': 'Technology'
            },
            {
                'id': 'job_002',
                'title': 'Product Manager',
                'company': 'Innovation Labs',
                'location': 'New York, NY',
                'description': 'Join our product team to drive innovation and growth...',
                'requirements': ['Product Management', 'Analytics', 'Agile', 'Leadership'],
                'salary_range': '$100,000 - $140,000',
                'posted_date': '2025-08-02',
                'job_type': 'Full-time',
                'experience_level': 'Mid-Senior',
                'industry': 'Technology'
            },
            {
                'id': 'job_003',
                'title': 'Data Scientist',
                'company': 'DataTech Solutions',
                'location': 'Remote',
                'description': 'Analyze complex datasets and build machine learning models...',
                'requirements': ['Python', 'Machine Learning', 'SQL', 'Statistics'],
                'salary_range': '$90,000 - $130,000',
                'posted_date': '2025-08-03',
                'job_type': 'Full-time',
                'experience_level': 'Mid-level',
                'industry': 'Data Science'
            },
            {
                'id': 'job_004',
                'title': 'UX Designer',
                'company': 'Design Studio',
                'location': 'Los Angeles, CA',
                'description': 'Create intuitive and beautiful user experiences...',
                'requirements': ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
                'salary_range': '$80,000 - $110,000',
                'posted_date': '2025-08-04',
                'job_type': 'Full-time',
                'experience_level': 'Mid-level',
                'industry': 'Design'
            },
            {
                'id': 'job_005',
                'title': 'DevOps Engineer',
                'company': 'Cloud Systems Inc',
                'location': 'Seattle, WA',
                'description': 'Manage cloud infrastructure and deployment pipelines...',
                'requirements': ['AWS', 'Kubernetes', 'Docker', 'CI/CD', 'Terraform'],
                'salary_range': '$110,000 - $150,000',
                'posted_date': '2025-08-05',
                'job_type': 'Full-time',
                'experience_level': 'Senior',
                'industry': 'Technology'
            }
        ]
    
    def get_authorization_url(self, state=None):
        """Generate LinkedIn OAuth authorization URL"""
        params = {
            'response_type': 'code',
            'client_id': self.client_id,
            'redirect_uri': self.redirect_uri,
            'scope': ' '.join(self.scopes),
            'state': state or 'random_state_string'
        }
        
        return f"{self.auth_url}?{urllib.parse.urlencode(params)}"
    
    def exchange_code_for_token(self, code):
        """Exchange authorization code for access token"""
        data = {
            'grant_type': 'authorization_code',
            'code': code,
            'redirect_uri': self.redirect_uri,
            'client_id': self.client_id,
            'client_secret': self.client_secret
        }
        
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
        
        try:
            response = requests.post(self.token_url, data=data, headers=headers)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            return None
    
    def get_user_profile(self, access_token):
        """Get user profile information from LinkedIn"""
        headers = {
            'Authorization': f'Bearer {access_token}',
            'Content-Type': 'application/json'
        }
        
        try:
            # Get basic profile
            profile_response = requests.get(self.profile_url, headers=headers)
            profile_response.raise_for_status()
            profile_data = profile_response.json()
            
            # Get email
            email_response = requests.get(self.email_url, headers=headers)
            email_response.raise_for_status()
            email_data = email_response.json()
            
            # Extract email
            email = None
            if 'elements' in email_data and len(email_data['elements']) > 0:
                email = email_data['elements'][0]['handle~']['emailAddress']
            
            # Format profile data
            formatted_profile = {
                'id': profile_data.get('id'),
                'first_name': profile_data.get('localizedFirstName'),
                'last_name': profile_data.get('localizedLastName'),
                'email': email,
                'headline': profile_data.get('localizedHeadline'),
                'profile_picture': None
            }
            
            # Extract profile picture if available
            if 'profilePicture' in profile_data:
                display_image = profile_data['profilePicture'].get('displayImage~')
                if display_image and 'elements' in display_image:
                    elements = display_image['elements']
                    if elements:
                        # Get the largest image
                        largest_image = max(elements, key=lambda x: x.get('data', {}).get('com.linkedin.digitalmedia.mediaartifact.StillImage', {}).get('storageSize', {}).get('width', 0))
                        identifiers = largest_image.get('identifiers', [])
                        if identifiers:
                            formatted_profile['profile_picture'] = identifiers[0].get('identifier')
            
            return formatted_profile
            
        except requests.exceptions.RequestException as e:
            return None
    
    def analyze_profile_for_jobs(self, profile_data, cv_data=None):
        """Analyze user profile and CV to recommend suitable jobs"""
        user_skills = []
        user_experience_level = 'Entry-level'
        user_industry_preferences = []
        
        # Extract skills from profile headline
        if profile_data.get('headline'):
            headline = profile_data['headline'].lower()
            # Simple keyword matching for skills
            skill_keywords = ['python', 'javascript', 'react', 'aws', 'docker', 'sql', 'machine learning', 
                            'product management', 'design', 'figma', 'kubernetes', 'devops']
            user_skills = [skill for skill in skill_keywords if skill in headline]
        
        # Extract additional information from CV data if available
        if cv_data:
            # Extract skills from CV
            if 'skills' in cv_data and isinstance(cv_data['skills'], list):
                user_skills.extend([skill.lower() for skill in cv_data['skills']])
            
            # Determine experience level from work experience
            if 'experience' in cv_data and cv_data['experience']:
                total_years = len(cv_data['experience'])  # Simplified calculation
                if total_years >= 5:
                    user_experience_level = 'Senior'
                elif total_years >= 2:
                    user_experience_level = 'Mid-level'
                else:
                    user_experience_level = 'Entry-level'
        
        # Remove duplicates from skills
        user_skills = list(set(user_skills))
        
        # Score jobs based on skill match and experience level
        scored_jobs = []
        for job in self.mock_jobs:
            score = 0
            
            # Skill matching
            job_requirements = [req.lower() for req in job['requirements']]
            skill_matches = len(set(user_skills) & set(job_requirements))
            score += skill_matches * 10
            
            # Experience level matching
            if user_experience_level.lower() in job['experience_level'].lower():
                score += 20
            
            # Add job with score
            job_with_score = job.copy()
            job_with_score['match_score'] = score
            job_with_score['matching_skills'] = list(set(user_skills) & set(job_requirements))
            scored_jobs.append(job_with_score)
        
        # Sort by score (highest first) and return top matches
        scored_jobs.sort(key=lambda x: x['match_score'], reverse=True)
        return scored_jobs[:10]  # Return top 10 matches
    
    def get_job_recommendations(self, user_id, profile_data=None, cv_data=None):
        """Get personalized job recommendations for user"""
        if not profile_data:
            # In a real implementation, fetch from database
            profile_data = {'headline': 'Software Engineer'}
        
        recommended_jobs = self.analyze_profile_for_jobs(profile_data, cv_data)
        
        # Add recommendation metadata
        recommendation_data = {
            'user_id': user_id,
            'generated_at': datetime.now().isoformat(),
            'total_jobs': len(recommended_jobs),
            'jobs': recommended_jobs,
            'recommendation_factors': {
                'skills_based': True,
                'experience_level': True,
                'location_preference': False,  # Not implemented yet
                'industry_preference': False   # Not implemented yet
            }
        }
        
        return recommendation_data
    
    def search_jobs(self, query=None, location=None, experience_level=None, job_type=None):
        """Search jobs with filters"""
        filtered_jobs = self.mock_jobs.copy()
        
        # Apply filters
        if query:
            query_lower = query.lower()
            filtered_jobs = [
                job for job in filtered_jobs 
                if query_lower in job['title'].lower() or 
                   query_lower in job['description'].lower() or
                   any(query_lower in req.lower() for req in job['requirements'])
            ]
        
        if location:
            location_lower = location.lower()
            filtered_jobs = [
                job for job in filtered_jobs 
                if location_lower in job['location'].lower() or job['location'].lower() == 'remote'
            ]
        
        if experience_level:
            filtered_jobs = [
                job for job in filtered_jobs 
                if experience_level.lower() in job['experience_level'].lower()
            ]
        
        if job_type:
            filtered_jobs = [
                job for job in filtered_jobs 
                if job_type.lower() in job['job_type'].lower()
            ]
        
        return {
            'query': query,
            'filters': {
                'location': location,
                'experience_level': experience_level,
                'job_type': job_type
            },
            'total_results': len(filtered_jobs),
            'jobs': filtered_jobs
        }

# Initialize LinkedIn integration
linkedin_integration = LinkedInIntegration()

@linkedin_bp.route('/auth-url', methods=['GET'])
@cross_origin()
def get_auth_url():
    """Get LinkedIn OAuth authorization URL"""
    try:
        state = request.args.get('state', 'jobmind_state')
        auth_url = linkedin_integration.get_authorization_url(state)
        
        return jsonify({
            'success': True,
            'auth_url': auth_url
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/callback', methods=['GET'])
@cross_origin()
def linkedin_callback():
    """Handle LinkedIn OAuth callback"""
    try:
        code = request.args.get('code')
        state = request.args.get('state')
        error = request.args.get('error')
        
        if error:
            return jsonify({
                'success': False,
                'error': f'LinkedIn OAuth error: {error}'
            }), 400
        
        if not code:
            return jsonify({
                'success': False,
                'error': 'No authorization code received'
            }), 400
        
        # Exchange code for token
        token_data = linkedin_integration.exchange_code_for_token(code)
        if not token_data:
            return jsonify({
                'success': False,
                'error': 'Failed to exchange code for token'
            }), 400
        
        access_token = token_data.get('access_token')
        if not access_token:
            return jsonify({
                'success': False,
                'error': 'No access token received'
            }), 400
        
        # Get user profile
        profile_data = linkedin_integration.get_user_profile(access_token)
        if not profile_data:
            return jsonify({
                'success': False,
                'error': 'Failed to fetch user profile'
            }), 400
        
        # Store in session (in production, store in database)
        session['linkedin_token'] = access_token
        session['linkedin_profile'] = profile_data
        
        return jsonify({
            'success': True,
            'profile': profile_data,
            'message': 'LinkedIn account connected successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/profile', methods=['GET'])
@cross_origin()
def get_linkedin_profile():
    """Get stored LinkedIn profile"""
    try:
        profile = session.get('linkedin_profile')
        if not profile:
            return jsonify({
                'success': False,
                'error': 'No LinkedIn profile found. Please connect your account first.'
            }), 404
        
        return jsonify({
            'success': True,
            'profile': profile
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/job-recommendations', methods=['GET', 'POST'])
@cross_origin()
def get_job_recommendations():
    """Get personalized job recommendations"""
    try:
        user_id = request.args.get('user_id', 'default_user')
        
        # Get LinkedIn profile from session
        profile_data = session.get('linkedin_profile')
        
        # Get CV data if provided in POST request
        cv_data = None
        if request.method == 'POST':
            cv_data = request.get_json()
        
        recommendations = linkedin_integration.get_job_recommendations(
            user_id=user_id,
            profile_data=profile_data,
            cv_data=cv_data
        )
        
        return jsonify({
            'success': True,
            'recommendations': recommendations
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/job-search', methods=['GET'])
@cross_origin()
def search_jobs():
    """Search jobs with filters"""
    try:
        query = request.args.get('query')
        location = request.args.get('location')
        experience_level = request.args.get('experience_level')
        job_type = request.args.get('job_type')
        
        results = linkedin_integration.search_jobs(
            query=query,
            location=location,
            experience_level=experience_level,
            job_type=job_type
        )
        
        return jsonify({
            'success': True,
            'results': results
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/disconnect', methods=['POST'])
@cross_origin()
def disconnect_linkedin():
    """Disconnect LinkedIn account"""
    try:
        # Clear session data
        session.pop('linkedin_token', None)
        session.pop('linkedin_profile', None)
        
        return jsonify({
            'success': True,
            'message': 'LinkedIn account disconnected successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@linkedin_bp.route('/connection-status', methods=['GET'])
@cross_origin()
def get_connection_status():
    """Check LinkedIn connection status"""
    try:
        is_connected = 'linkedin_profile' in session and 'linkedin_token' in session
        profile = session.get('linkedin_profile') if is_connected else None
        
        return jsonify({
            'success': True,
            'is_connected': is_connected,
            'profile': profile
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

