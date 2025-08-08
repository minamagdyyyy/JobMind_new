from flask import Blueprint, request, jsonify, session, redirect, url_for
from authlib.integrations.flask_client import OAuth
from flask_cors import cross_origin
import os
import requests
from src.models.user import db, User

auth_bp = Blueprint('auth', __name__)

# OAuth configuration
oauth = OAuth()

# Google OAuth
google = oauth.register(
    name='google',
    client_id=os.getenv('GOOGLE_CLIENT_ID', 'demo-google-client-id'),
    client_secret=os.getenv('GOOGLE_CLIENT_SECRET', 'demo-google-secret'),
    server_metadata_url='https://accounts.google.com/.well-known/openid_configuration',
    client_kwargs={
        'scope': 'openid email profile'
    }
)

# LinkedIn OAuth
linkedin = oauth.register(
    name='linkedin',
    client_id=os.getenv('LINKEDIN_CLIENT_ID', 'demo-linkedin-client-id'),
    client_secret=os.getenv('LINKEDIN_CLIENT_SECRET', 'demo-linkedin-secret'),
    access_token_url='https://www.linkedin.com/oauth/v2/accessToken',
    authorize_url='https://www.linkedin.com/oauth/v2/authorization',
    api_base_url='https://api.linkedin.com/v2/',
    client_kwargs={'scope': 'r_liteprofile r_emailaddress'},
)

@auth_bp.route('/login/google')
@cross_origin()
def google_login():
    """Initiate Google OAuth login"""
    try:
        # For demo purposes, simulate successful Google login
        user_data = {
            'id': 'google_demo_123',
            'email': 'demo@gmail.com',
            'name': 'Demo Google User',
            'provider': 'google',
            'avatar': 'https://via.placeholder.com/150'
        }
        
        # Create or update user in database
        user = User.query.filter_by(email=user_data['email']).first()
        if not user:
            user = User(
                email=user_data['email'],
                name=user_data['name'],
                provider=user_data['provider'],
                provider_id=user_data['id'],
                avatar_url=user_data['avatar']
            )
            db.session.add(user)
            db.session.commit()
        
        # Store user in session
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_name'] = user.name
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'provider': user.provider,
                'avatar': user.avatar_url
            },
            'token': f'google_token_{user.id}'
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/login/linkedin')
@cross_origin()
def linkedin_login():
    """Initiate LinkedIn OAuth login"""
    try:
        # For demo purposes, simulate successful LinkedIn login
        user_data = {
            'id': 'linkedin_demo_456',
            'email': 'demo@linkedin.com',
            'name': 'Demo LinkedIn User',
            'provider': 'linkedin',
            'avatar': 'https://via.placeholder.com/150'
        }
        
        # Create or update user in database
        user = User.query.filter_by(email=user_data['email']).first()
        if not user:
            user = User(
                email=user_data['email'],
                name=user_data['name'],
                provider=user_data['provider'],
                provider_id=user_data['id'],
                avatar_url=user_data['avatar']
            )
            db.session.add(user)
            db.session.commit()
        
        # Store user in session
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_name'] = user.name
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'provider': user.provider,
                'avatar': user.avatar_url
            },
            'token': f'linkedin_token_{user.id}'
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/login/facebook')
@cross_origin()
def facebook_login():
    """Simulate Facebook OAuth login"""
    try:
        user_data = {
            'id': 'facebook_demo_789',
            'email': 'demo@facebook.com',
            'name': 'Demo Facebook User',
            'provider': 'facebook',
            'avatar': 'https://via.placeholder.com/150'
        }
        
        # Create or update user in database
        user = User.query.filter_by(email=user_data['email']).first()
        if not user:
            user = User(
                email=user_data['email'],
                name=user_data['name'],
                provider=user_data['provider'],
                provider_id=user_data['id'],
                avatar_url=user_data['avatar']
            )
            db.session.add(user)
            db.session.commit()
        
        # Store user in session
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_name'] = user.name
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'provider': user.provider,
                'avatar': user.avatar_url
            },
            'token': f'facebook_token_{user.id}'
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/login/twitter')
@cross_origin()
def twitter_login():
    """Simulate Twitter OAuth login"""
    try:
        user_data = {
            'id': 'twitter_demo_101',
            'email': 'demo@twitter.com',
            'name': 'Demo Twitter User',
            'provider': 'twitter',
            'avatar': 'https://via.placeholder.com/150'
        }
        
        # Create or update user in database
        user = User.query.filter_by(email=user_data['email']).first()
        if not user:
            user = User(
                email=user_data['email'],
                name=user_data['name'],
                provider=user_data['provider'],
                provider_id=user_data['id'],
                avatar_url=user_data['avatar']
            )
            db.session.add(user)
            db.session.commit()
        
        # Store user in session
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_name'] = user.name
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'provider': user.provider,
                'avatar': user.avatar_url
            },
            'token': f'twitter_token_{user.id}'
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/login/email', methods=['POST'])
@cross_origin()
def email_login():
    """Traditional email/password login"""
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        
        if not email or not password:
            return jsonify({'success': False, 'error': 'Email and password required'}), 400
        
        # For demo purposes, accept any email/password combination
        user_data = {
            'id': f'email_demo_{hash(email) % 1000}',
            'email': email,
            'name': email.split('@')[0].title(),
            'provider': 'email',
            'avatar': 'https://via.placeholder.com/150'
        }
        
        # Create or update user in database
        user = User.query.filter_by(email=user_data['email']).first()
        if not user:
            user = User(
                email=user_data['email'],
                name=user_data['name'],
                provider=user_data['provider'],
                provider_id=user_data['id'],
                avatar_url=user_data['avatar']
            )
            db.session.add(user)
            db.session.commit()
        
        # Store user in session
        session['user_id'] = user.id
        session['user_email'] = user.email
        session['user_name'] = user.name
        
        return jsonify({
            'success': True,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'provider': user.provider,
                'avatar': user.avatar_url
            },
            'token': f'email_token_{user.id}'
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/logout', methods=['POST'])
@cross_origin()
def logout():
    """Logout user"""
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'})

@auth_bp.route('/me')
@cross_origin()
def get_current_user():
    """Get current user info"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'}), 401
    
    user = User.query.get(session['user_id'])
    if not user:
        return jsonify({'success': False, 'error': 'User not found'}), 404
    
    return jsonify({
        'success': True,
        'user': {
            'id': user.id,
            'email': user.email,
            'name': user.name,
            'provider': user.provider,
            'avatar': user.avatar_url
        }
    })

