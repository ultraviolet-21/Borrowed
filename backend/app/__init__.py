# backend/app/__init__.py

import os
from flask import Flask
from dotenv import load_dotenv
from flask_cors import CORS
from flask_jwt_extended import JWTManager

# Load environment variables
load_dotenv()

# Initialize JWT globally
jwt = JWTManager()

def create_app():
    app = Flask(__name__)

    # Basic config
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY")
    app.config["JWT_SECRET_KEY"] = os.getenv("SECRET_KEY")

    # Enable CORS for frontend (supports_credentials required for session cookies)
    CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

    # Initialize JWT
    jwt.init_app(app)

    # Register routes blueprint
    from backend.app.routes import bp
    app.register_blueprint(bp)

    return app