from flask import (
    session,
    jsonify,
    request,
    render_template,
    redirect,
    url_for,
    Blueprint
)
from werkzeug.security import check_password_hash, generate_password_hash
from datetime import datetime

bp = Blueprint("main", __name__)

@bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "up"}), 200

@bp.route("/signUp")
def signUp():
    repo = UserRepository()
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if (repo.get_user_by_email()):
        return jsonify({"error", "Your account already exists, log in instead"})
    
    hashed_password = generate_password_hash(password)
    repo.create_user(name, email, hashed_password)

# ---------------------------
# LOGIN (POST)
# ---------------------------
@bp.route("/login", methods=["POST"])
def login_post():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing credentials"}), 400

    user_repo = TodoRepository()
    user = user_repo.get_by_email(email)

    if user and check_password_hash(user.password_hash, password):
        session["user_id"] = user.id
        return jsonify({"success": True}), 200

    return jsonify({"error": "Could not log you in, check your credentials"}), 401


    

@bp.route("/logout", methods = ["POST"])
def logout():
    session.clear()
    session.modified = True
    return jsonify({"success": True})