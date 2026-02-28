from flask import Flask
import os 
from dotenv import load_dotenv

load_dotenv()
my_secret = os.environ.get("SECRET_KEY")

def create_app():
    app = Flask(__name__)
    app.secret_key = my_secret

    from app.routes import bp
    app.register_blueprint(bp)

    return app  
