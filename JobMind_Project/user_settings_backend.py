"""
User Settings and Profile Management Backend for JobMind
Handles user profile updates, settings, and preferences
"""

import os
import json
from datetime import datetime
from flask import Blueprint, request, jsonify, session
from flask_cors import cross_origin
from werkzeug.utils import secure_filename
import hashlib
import uuid

user_settings_bp = Blueprint('user_settings', __name__)

class UserSettingsManager:
    def __init__(self):
        self.upload_folder = 'uploads/profile_pictures'
        self.allowed_extensions = {'png', 'jpg', 'jpeg', 'gif'}
        
        # Create upload directory if it doesn't exist
        os.makedirs(self.upload_folder, exist_ok=True)
        
        # Mock user database (in production, use real database)
        self.users_db = {}
        self.settings_db = {}
    
    def allowed_file(self, filename):
        """Check if file extension is allowed"""
        return '.' in filename and \
               filename.rsplit('.', 1)[1].lower() in self.allowed_extensions
    
    def save_profile_picture(self, file, user_id):
        """Save uploaded profile picture"""
        if file and self.allowed_file(file.filename):
            # Generate unique filename
            file_extension = file.filename.rsplit('.', 1)[1].lower()
            filename = f"{user_id}_{uuid.uuid4().hex}.{file_extension}"
            filepath = os.path.join(self.upload_folder, filename)
            
            # Save file
            file.save(filepath)
            
            return filepath
        return None
    
    def get_user_profile(self, user_id):
        """Get user profile data"""
        if user_id in self.users_db:
            return self.users_db[user_id]
        
        # Return default profile if not found
        return {
            'user_id': user_id,
            'first_name': '',
            'last_name': '',
            'email': '',
            'phone': '',
            'location': '',
            'bio': '',
            'website': '',
            'linkedin_url': '',
            'job_title': '',
            'company': '',
            'profile_picture': None,
            'created_at': datetime.now().isoformat(),
            'updated_at': datetime.now().isoformat()
        }
    
    def update_user_profile(self, user_id, profile_data, profile_picture=None):
        """Update user profile"""
        try:
            # Get existing profile or create new one
            current_profile = self.get_user_profile(user_id)
            
            # Update profile data
            allowed_fields = [
                'first_name', 'last_name', 'email', 'phone', 'location',
                'bio', 'website', 'linkedin_url', 'job_title', 'company'
            ]
            
            for field in allowed_fields:
                if field in profile_data:
                    current_profile[field] = profile_data[field]
            
            # Handle profile picture upload
            if profile_picture:
                picture_path = self.save_profile_picture(profile_picture, user_id)
                if picture_path:
                    current_profile['profile_picture'] = picture_path
            
            # Update timestamps
            current_profile['updated_at'] = datetime.now().isoformat()
            
            # Save to database
            self.users_db[user_id] = current_profile
            
            return current_profile, None
            
        except Exception as e:
            return None, str(e)
    
    def get_user_settings(self, user_id):
        """Get user settings"""
        if user_id in self.settings_db:
            return self.settings_db[user_id]
        
        # Return default settings if not found
        return {
            'user_id': user_id,
            'email_notifications': True,
            'push_notifications': False,
            'job_alerts': True,
            'marketing_emails': False,
            'dark_mode': False,
            'auto_save': True,
            'language': 'en',
            'timezone': 'UTC',
            'created_at': datetime.now().isoformat(),
            'updated_at': datetime.now().isoformat()
        }
    
    def update_user_settings(self, user_id, settings_data):
        """Update user settings"""
        try:
            # Get existing settings or create new ones
            current_settings = self.get_user_settings(user_id)
            
            # Update settings data
            allowed_fields = [
                'email_notifications', 'push_notifications', 'job_alerts',
                'marketing_emails', 'dark_mode', 'auto_save', 'language', 'timezone'
            ]
            
            for field in allowed_fields:
                if field in settings_data:
                    current_settings[field] = settings_data[field]
            
            # Update timestamp
            current_settings['updated_at'] = datetime.now().isoformat()
            
            # Save to database
            self.settings_db[user_id] = current_settings
            
            return current_settings, None
            
        except Exception as e:
            return None, str(e)
    
    def change_password(self, user_id, current_password, new_password):
        """Change user password"""
        try:
            # In a real application, verify current password and hash new password
            # For now, just simulate the process
            
            # Hash the new password (simplified)
            password_hash = hashlib.sha256(new_password.encode()).hexdigest()
            
            # Update user record (in real app, update in database)
            if user_id not in self.users_db:
                self.users_db[user_id] = self.get_user_profile(user_id)
            
            self.users_db[user_id]['password_hash'] = password_hash
            self.users_db[user_id]['password_updated_at'] = datetime.now().isoformat()
            
            return True, None
            
        except Exception as e:
            return False, str(e)
    
    def delete_user_account(self, user_id):
        """Delete user account and all associated data"""
        try:
            # Remove profile picture if exists
            if user_id in self.users_db and self.users_db[user_id].get('profile_picture'):
                picture_path = self.users_db[user_id]['profile_picture']
                if os.path.exists(picture_path):
                    os.remove(picture_path)
            
            # Remove from databases
            self.users_db.pop(user_id, None)
            self.settings_db.pop(user_id, None)
            
            return True, None
            
        except Exception as e:
            return False, str(e)
    
    def export_user_data(self, user_id):
        """Export all user data"""
        try:
            user_data = {
                'profile': self.get_user_profile(user_id),
                'settings': self.get_user_settings(user_id),
                'export_date': datetime.now().isoformat()
            }
            
            return user_data, None
            
        except Exception as e:
            return None, str(e)

# Initialize settings manager
settings_manager = UserSettingsManager()

@user_settings_bp.route('/profile', methods=['GET'])
@cross_origin()
def get_profile():
    """Get user profile"""
    try:
        user_id = request.args.get('user_id', 'default_user')
        
        profile = settings_manager.get_user_profile(user_id)
        
        return jsonify({
            'success': True,
            'profile': profile
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/profile', methods=['POST'])
@cross_origin()
def update_profile():
    """Update user profile"""
    try:
        user_id = request.form.get('user_id', 'default_user')
        
        # Get profile data from form
        profile_data = {}
        allowed_fields = [
            'first_name', 'last_name', 'email', 'phone', 'location',
            'bio', 'website', 'linkedin_url', 'job_title', 'company'
        ]
        
        for field in allowed_fields:
            if field in request.form:
                profile_data[field] = request.form[field]
        
        # Handle profile picture upload
        profile_picture = None
        if 'profile_picture' in request.files:
            profile_picture = request.files['profile_picture']
            if profile_picture.filename == '':
                profile_picture = None
        
        # Update profile
        updated_profile, error = settings_manager.update_user_profile(
            user_id, profile_data, profile_picture
        )
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 400
        
        return jsonify({
            'success': True,
            'profile': updated_profile,
            'message': 'Profile updated successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/settings', methods=['GET'])
@cross_origin()
def get_settings():
    """Get user settings"""
    try:
        user_id = request.args.get('user_id', 'default_user')
        
        settings = settings_manager.get_user_settings(user_id)
        
        return jsonify({
            'success': True,
            'settings': settings
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/settings', methods=['POST'])
@cross_origin()
def update_settings():
    """Update user settings"""
    try:
        data = request.get_json()
        user_id = data.get('user_id', 'default_user')
        
        # Update settings
        updated_settings, error = settings_manager.update_user_settings(
            user_id, data
        )
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 400
        
        return jsonify({
            'success': True,
            'settings': updated_settings,
            'message': 'Settings updated successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/change-password', methods=['POST'])
@cross_origin()
def change_password():
    """Change user password"""
    try:
        data = request.get_json()
        user_id = data.get('user_id', 'default_user')
        current_password = data.get('current_password')
        new_password = data.get('new_password')
        
        if not current_password or not new_password:
            return jsonify({
                'success': False,
                'error': 'Current password and new password are required'
            }), 400
        
        if len(new_password) < 8:
            return jsonify({
                'success': False,
                'error': 'New password must be at least 8 characters long'
            }), 400
        
        success, error = settings_manager.change_password(
            user_id, current_password, new_password
        )
        
        if not success:
            return jsonify({
                'success': False,
                'error': error or 'Failed to change password'
            }), 400
        
        return jsonify({
            'success': True,
            'message': 'Password changed successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/delete-account', methods=['POST'])
@cross_origin()
def delete_account():
    """Delete user account"""
    try:
        data = request.get_json()
        user_id = data.get('user_id', 'default_user')
        password = data.get('password')
        
        if not password:
            return jsonify({
                'success': False,
                'error': 'Password is required to delete account'
            }), 400
        
        # In a real application, verify password before deletion
        success, error = settings_manager.delete_user_account(user_id)
        
        if not success:
            return jsonify({
                'success': False,
                'error': error or 'Failed to delete account'
            }), 400
        
        # Clear session
        session.clear()
        
        return jsonify({
            'success': True,
            'message': 'Account deleted successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/export-data', methods=['GET'])
@cross_origin()
def export_data():
    """Export user data"""
    try:
        user_id = request.args.get('user_id', 'default_user')
        
        user_data, error = settings_manager.export_user_data(user_id)
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 400
        
        return jsonify({
            'success': True,
            'data': user_data
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@user_settings_bp.route('/upload-avatar', methods=['POST'])
@cross_origin()
def upload_avatar():
    """Upload profile avatar"""
    try:
        user_id = request.form.get('user_id', 'default_user')
        
        if 'avatar' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file uploaded'
            }), 400
        
        file = request.files['avatar']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        if not settings_manager.allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': 'File type not allowed. Please upload PNG, JPG, JPEG, or GIF files.'
            }), 400
        
        # Save the file
        file_path = settings_manager.save_profile_picture(file, user_id)
        
        if not file_path:
            return jsonify({
                'success': False,
                'error': 'Failed to save file'
            }), 500
        
        # Update user profile with new picture path
        profile_data = {'profile_picture': file_path}
        updated_profile, error = settings_manager.update_user_profile(
            user_id, profile_data
        )
        
        if error:
            return jsonify({
                'success': False,
                'error': error
            }), 400
        
        return jsonify({
            'success': True,
            'profile_picture_url': file_path,
            'message': 'Avatar uploaded successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

