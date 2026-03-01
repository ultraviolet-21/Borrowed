from flask import (
    session as flask_session, # Renamed to avoid conflict with DB session
    jsonify,
    request,
    Blueprint
)
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.security import check_password_hash, generate_password_hash
from datetime import datetime, timezone, timedelta
from backend.app.repositories import UserRepository
from backend.app.models import Post
from backend.app.db import SessionLocal

bp = Blueprint("main", __name__)

# ... (imports remain the same)

def serialize_post(post):
    """Helper to ensure all frontend fields are present and safe"""
    return {
        "id": post.id,
        "post_type": getattr(post, "post_type", "borrow"),
        "category": post.category,
        # Logic to ensure the title isn't empty
        "post_text": post.post_text if post.post_text else post.post_desc,
        "post_desc": post.post_desc if post.post_desc else "No description provided.",
        "item_name": getattr(post, "item_name", "Item"),
        "brand": getattr(post, "brand", "Generic"),
        "material": getattr(post, "material", "N/A"),
        "condition": getattr(post, "condition", "Used"),
        "created_at": post.created_at.isoformat(),
        "status": post.status,
        "user_name": post.user.name if post.user else "Anonymous User"
    }

@bp.route("/sell", methods=["GET"])
def get_sell_posts():
    db = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        category = request.args.get("category")

        # Query only 'sell' type posts that are open and not expired
        query = db.query(Post).filter(
            Post.post_type == "sell",
            Post.status == "open",
            Post.expires_at > now
        )
        
        if category:
            query = query.filter(Post.category == category)

        posts = query.order_by(Post.created_at.desc()).all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()
# --- UPDATED GENERAL FEED ---
@bp.route("/posts", methods=["GET"])
def get_posts():
    db = SessionLocal()
    category = request.args.get("category")
    now = datetime.now(timezone.utc)

    query = db.query(Post).filter(
        Post.status == "open",
        Post.expires_at > now
    )

    if category:
        query = query.filter(Post.category == category)

    posts = query.order_by(Post.created_at.desc()).all()
    result = [serialize_post(p) for p in posts]
    db.close()
    return jsonify(result)

# --- AUTH & OTHER ROUTES ---
@bp.route("/login", methods=["POST"])
def login_post():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    user_repo = UserRepository()
    user = user_repo.get_by_email(email)

    if user and check_password_hash(user.password_hash, password):
        flask_session["user_id"] = user.id # Uses renamed import
        return jsonify({"success": True}), 200
    return jsonify({"error": "Invalid credentials"}), 401

@bp.route("/logout", methods=["POST"])
def logout():
    flask_session.clear()
    return jsonify({"success": True})