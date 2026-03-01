from flask import (
    session,
    jsonify,
    request,
    render_template,
    redirect,
    url_for,
    Blueprint
)
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.security import check_password_hash, generate_password_hash
from datetime import datetime, timezone, timedelta
from backend.app.repositories import UserRepository
from backend.app.models import Post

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

    user_repo = UserRepository()
    user = user_repo.get_by_email(email)

    if user and check_password_hash(user.password_hash, password):
        session["user_id"] = user.id
        return jsonify({"success": True}), 200

    return jsonify({"error": "Could not log you in, check your credentials"}), 401

@bp.route("/posts", methods=["POST"])
@jwt_required()
def create_post():

    current_user_id = get_jwt_identity()
    data = request.get_json()

    category = data.get("category")
    post_text = data.get("post_text")

    # Validate input
    if not category or not post_text:
        return jsonify({"error": "Category and post_text are required"}), 400

    # Set expiration (3 days)
    expires = datetime.now(timezone.utc) + timedelta(days=3)

    new_post = Post(
        category=category.strip(),
        post_text=post_text.strip(),
        user_id=current_user_id,
        expires_at=expires
        # created_at auto-handled
        # status auto = "open"
    )

    db.session.add(new_post)
    db.session.commit()

    return jsonify({
        "id": new_post.id,
        "category": new_post.category,
        "post_text": new_post.post_text,
        "status": new_post.status,
        "created_at": new_post.created_at.isoformat(),
        "expires_at": new_post.expires_at.isoformat(),
        "user_id": new_post.user_id
    }), 201

@bp.route("/logout", methods = ["POST"])
def logout():
    session.clear()
    session.modified = True
    return jsonify({"success": True})
