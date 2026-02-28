from flask import Flask
import os 
from dotenv import load_dotenv

from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config

db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()

load_dotenv()
#my_secret = os.environ.get("SECRET_KEY")

def create_app(config_class=Config):
    app = Flask(__name__)
    #app.secret_key = my_secret

    app.config.from_object(config_class)

    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(app)

    from app.routes import bp
    app.register_blueprint(bp)

    return app  
