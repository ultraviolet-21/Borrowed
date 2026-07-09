from flask import (
    session as flask_session,
    jsonify,
    request,
    Blueprint,
    render_template,
    redirect,
    url_for,
)
from sqlalchemy import or_
from datetime import datetime, timezone, timedelta
from werkzeug.security import check_password_hash, generate_password_hash

# Importing from your app structure
from backend.app.models import Post, Conversation, Message, User
from backend.app.db import SessionLocal

bp = Blueprint("main", __name__)

# --- HELPERS ---

def serialize_post(post):
    """
    Helper to ensure all frontend fields are present.
    Matches the fields expected by the React SellPage.
    """
    return {
        "id": post.id,
        "post_type": getattr(post, "post_type", "sell"),
        "category": post.category,
        "post_text": post.post_text, # Used for the main title on cards
        "post_desc": post.post_desc, # Used for the detail paragraph
        "item_name": getattr(post, "item_name", None),
        "brand": getattr(post, "brand", None),
        "material": getattr(post, "material", None),
        "condition": getattr(post, "condition", None),
        "price": post.price or 0,
        "created_at": post.created_at.isoformat() if post.created_at else None,
        "expires_at": post.expires_at.isoformat() if post.expires_at else None,
        "status": post.status,
        "user_id": post.user_id, # Crucial for messaging
        "user_name": post.user.name if post.user else "Unknown User"
    }

# --- CONVERSATION & MESSAGING ROUTES ---

@bp.route("/conversations/get_or_create", methods=["POST"])
def get_or_create_conversation():
    db = SessionLocal()
    try:
        data = request.get_json()
        post_id = data.get("post_id")
        lender_id = data.get("lender_id")
        borrower_id = flask_session.get("user_id", 1)  # Fallback to 1 for dev/testing

        if not post_id or not lender_id:
            return jsonify({"error": "Missing post_id or lender_id"}), 400

        if int(borrower_id) == int(lender_id):
            return jsonify({"error": "You cannot message yourself"}), 400

        # Check if a conversation already exists for this specific item between these two users
        existing = db.query(Conversation).filter(
            Conversation.post_id == post_id,
            Conversation.borrower_id == borrower_id,
            Conversation.lender_id == lender_id
        ).first()

        if existing:
            return jsonify({"conversation_id": existing.id})

        # Create new conversation if it doesn't exist
        new_conv = Conversation(
            post_id=post_id,
            borrower_id=borrower_id,
            lender_id=lender_id
        )
        db.add(new_conv)
        db.commit()
        db.refresh(new_conv)
        return jsonify({"conversation_id": new_conv.id})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@bp.route("/conversations", methods=["GET"])
def get_conversations():
    db = SessionLocal()
    try:
        user_id = flask_session.get("user_id", 1)
        # Find all chats where the user is either the buyer (borrower) or the seller (lender)
        convs = db.query(Conversation).filter(
            or_(Conversation.borrower_id == user_id, Conversation.lender_id == user_id)
        ).all()

        result = []
        for c in convs:
            # The 'other' user is the one who isn't the currently logged-in user
            other = c.lender if c.borrower_id == user_id else c.borrower
            result.append({
                "id": c.id,
                "other_user_name": other.name if other else "User",
                "post_title": c.post.post_text if (c.post and c.post.post_text) else "Item"
            })
        return jsonify(result)
    finally:
        db.close()

@bp.route("/messages/<int:conv_id>", methods=["GET", "POST"])
def handle_messages(conv_id):
    db = SessionLocal()
    try:
        user_id = flask_session.get("user_id", 1)

        if request.method == "POST":
            data = request.get_json()
            if not data.get("text"):
                return jsonify({"error": "Message content is empty"}), 400
            
            msg = Message(
                conversation_id=conv_id,
                sender_id=user_id,
                content=data.get("text")
            )
            db.add(msg)
            db.commit()
            return jsonify({"success": True})

        # GET: Fetch message history for this chat
        messages = db.query(Message).filter(
            Message.conversation_id == conv_id
        ).order_by(Message.timestamp.asc()).all()

        return jsonify([{
            "id": m.id,
            "text": m.content,
            "sender": "me" if m.sender_id == user_id else "them",
            "timestamp": m.timestamp.isoformat()
        } for m in messages])
    finally:
        db.close()

# --- USER ROUTES ---

@bp.route("/me", methods=["GET"])
def get_current_user():
    user_id = flask_session.get("user_id", 1)
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            return jsonify({"error": "User not found"}), 404
        return jsonify({"id": user.id, "name": user.name})
    finally:
        db.close()

# --- POSTS / FEED ROUTES ---

@bp.route("/sell", methods=["GET", "POST"])
def sell_posts():
    db = SessionLocal()
    try:
        if request.method == "POST":
            data = request.get_json()
            user_id = flask_session.get("user_id", 1)

            new_post = Post(
                post_type="sell",
                category=data.get("category", "Misc"),
                post_text=data.get("item_name", ""),
                item_name=data.get("item_name", ""),
                brand=data.get("brand", ""),
                condition=data.get("condition", ""),
                post_desc=data.get("description", ""),
                price=float(data.get("price") or 0),
                status="open",
                expires_at=datetime.now(timezone.utc) + timedelta(days=30),
                user_id=user_id,
            )
            db.add(new_post)
            db.commit()
            db.refresh(new_post)
            return jsonify(serialize_post(new_post)), 201

        now = datetime.now(timezone.utc)
        posts = db.query(Post).filter(
            Post.post_type == "sell",
            Post.status == "open",
            Post.expires_at > now
        ).all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()

@bp.route("/borrow", methods=["GET", "POST"])
def borrow_posts():
    db = SessionLocal()
    try:
        if request.method == "POST":
            data = request.get_json()
            user_id = flask_session.get("user_id", 1)

            new_post = Post(
                post_type="borrow",
                category=data.get("category", "Misc"),
                post_text=data.get("title", ""),
                post_desc=data.get("comment", ""),
                status="open",
                expires_at=datetime.now(timezone.utc) + timedelta(days=30),
                user_id=user_id,
            )
            db.add(new_post)
            db.commit()
            db.refresh(new_post)
            return jsonify(serialize_post(new_post)), 201

        posts = db.query(Post).filter(
            Post.post_type == "borrow",
            Post.status == "open"
        ).all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()

@bp.route("/posts", methods=["GET"])
def get_posts():
    db = SessionLocal()
    try:
        posts = db.query(Post).filter(Post.status == "open").all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()

@bp.route("/posts/<int:post_id>", methods=["DELETE"])
def delete_post(post_id):
    user_id = flask_session.get("user_id", 1)
    db = SessionLocal()
    try:
        post = db.query(Post).filter(Post.id == post_id, Post.user_id == user_id).first()
        if not post:
            return jsonify({"error": "Post not found or not authorized"}), 404
        db.delete(post)
        db.commit()
        return jsonify({"success": True})
    finally:
        db.close()

# --- AUTHENTICATION ROUTES ---

@bp.route("/")
def index():
    return redirect(url_for("main.login_page"))

@bp.route("/login", methods=["GET", "POST"])
def login_page():
    if request.method == "GET":
        return render_template("login.html")

    data = request.get_json()
    if not data or not data.get("email") or not data.get("password"):
        return jsonify({"error": "Missing email or password"}), 400

    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == data["email"]).first()
        if user and check_password_hash(user.password_hash, data["password"]):
            flask_session["user_id"] = user.id
            return jsonify({"success": True, "user_id": user.id}), 200
        return jsonify({"error": "Incorrect email or password"}), 401
    finally:
        db.close()

@bp.route("/signup", methods=["GET", "POST"])
def signUp():
    if request.method == "GET":
        return render_template("signUp.html")

    data = request.get_json()
    if not data or not data.get("name") or not data.get("email") or not data.get("password"):
        return jsonify({"error": "All fields are required"}), 400

    db = SessionLocal()
    try:
        if db.query(User).filter(User.email == data["email"]).first():
            return jsonify({"error": "An account with that email already exists"}), 409
        new_user = User(
            name=data["name"],
            email=data["email"],
            password_hash=generate_password_hash(data["password"]),
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        flask_session["user_id"] = new_user.id
        return jsonify({"success": True, "user_id": new_user.id}), 201
    except Exception as e:
        db.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@bp.route("/logout", methods=["POST"])
def logout():
    flask_session.clear()
    return jsonify({"success": True})

@bp.route("/update_password", methods=["POST"])
def update_password():
    user_id = flask_session.get("user_id")
    if not user_id:
        return jsonify({"error": "Not logged in"}), 401

    data = request.get_json()
    old_password = data.get("old_password") if data else None
    new_password = data.get("new_password") if data else None
    if not old_password or not new_password:
        return jsonify({"error": "Old and new password are required"}), 400

    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user or not check_password_hash(user.password_hash, old_password):
            return jsonify({"error": "Current password is incorrect"}), 401

        user.password_hash = generate_password_hash(new_password)
        db.commit()
        return jsonify({"success": True})
    finally:
        db.close()