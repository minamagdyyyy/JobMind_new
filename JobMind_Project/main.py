import os
from flask import Flask, send_from_directory
from flask_cors import CORS

# Import blueprints
from user import user_bp, db  # Assuming db is also defined in user.py
from auth import auth_bp
from intelligent_chatbot import intelligent_chatbot_bp
from cv_builder_backend import cv_builder_bp
from linkedin_integration import linkedin_bp
from payment_integration import payment_bp
from user_settings_backend import user_settings_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Enable CORS for all routes
CORS(app, supports_credentials=True)

# Register blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(intelligent_chatbot_bp, url_prefix='/api/chatbot')
app.register_blueprint(cv_builder_bp, url_prefix='/api/cv')
app.register_blueprint(linkedin_bp, url_prefix='/api/linkedin')
app.register_blueprint(payment_bp, url_prefix='/api/payment')
app.register_blueprint(user_settings_bp, url_prefix='/api/user')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)
with app.app_context():
    db.create_all()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)


