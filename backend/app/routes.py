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
from backend.app.db import SessionLocal


bp = Blueprint("main", __name__)

# @bp.route('/health', methods=['GET'])
# def health_check():
#     return jsonify({"status": "up"}), 200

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

    if not category or not post_text:
        return jsonify({"error": "Category and post_text are required"}), 400

    expires = datetime.now(timezone.utc) + timedelta(days=3)

    # Use repository instead of direct db access
    new_post = UserRepository.create_post(
        category=category.strip(),
        post_text=post_text.strip(),
        created_at=datetime.now(timezone.utc),
        expires_at=expires,
        status="open",
        user_id=int(current_user_id)
    )

    return jsonify({
        "id": new_post.id,
        "category": new_post.category,
        "post_text": new_post.post_text,
        "status": new_post.status,
        "created_at": new_post.created_at.isoformat(),
        "expires_at": new_post.expires_at.isoformat(),
        "user_id": new_post.user_id
    }), 201

@bp.route("/posts", methods=["GET"])
def get_posts():

    session = SessionLocal()

    category = request.args.get("category")
    now = datetime.now(timezone.utc)

    query = session.query(Post).filter(
        Post.status == "open",
        Post.expires_at > now
    )

    if category:
        query = query.filter(Post.category == category)

    posts = query.order_by(Post.created_at.desc()).all()

    result = []
    for post in posts:
        result.append({
            "id": post.id,
            "category": post.category,
            "post_text": post.post_text,
            "post_desc": getattr(post, "post_desc", None),
            "created_at": post.created_at.isoformat(),
            "expires_at": post.expires_at.isoformat(),
            "status": post.status,
            "user_name": post.user.name
        })

    session.close()

    return jsonify(result)

@bp.route("/logout", methods = ["POST"])
def logout():
    session.clear()
    session.modified = True
    return jsonify({"success": True})
