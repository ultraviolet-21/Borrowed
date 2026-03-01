from flask import Flask
import os
from dotenv import load_dotenv
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config

# Initialize extensions (without app yet)
db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()

load_dotenv()



def create_app(config_class=Config):
    app = Flask(__name__)

    # Load config from Config class
    app.config.from_object(config_class)

    # Load secret key from .env
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY")
    app.config["JWT_SECRET_KEY"] = os.getenv("SECRET_KEY")

    # Initialize extensions with app
    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(app, origins=["http://localhost:3000"])

    # Register routes
    from backend.app.routes import bp
    app.register_blueprint(bp)

    return app