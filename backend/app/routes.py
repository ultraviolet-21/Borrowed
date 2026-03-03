from flask import (
    session as flask_session, 
    jsonify,
    request,
    Blueprint
)
from sqlalchemy import or_
from datetime import datetime, timezone
from werkzeug.security import check_password_hash

# Importing from your app structure
from backend.app.models import Post, Conversation, Message, User
from backend.app.db import SessionLocal
from backend.app.repositories import UserRepository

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
        "price": getattr(post, "price", 0),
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

# --- POSTS / FEED ROUTES ---

@bp.route("/sell", methods=["GET"])
def get_sell_posts():
    """Returns all active posts listed for sale/borrowing"""
    db = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        # Filter for 'sell' type, 'open' status, and hasn't expired yet
        query = db.query(Post).filter(
            Post.post_type == "sell", 
            Post.status == "open", 
            Post.expires_at > now
        )
        posts = query.all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()

@bp.route("/posts", methods=["GET"])
def get_posts():
    """Generic route to get all open posts"""
    db = SessionLocal()
    try:
        posts = db.query(Post).filter(Post.status == "open").all()
        return jsonify([serialize_post(p) for p in posts])
    finally:
        db.close()

# --- AUTHENTICATION ROUTES ---

@bp.route("/login", methods=["POST"])
def login_post():
    data = request.get_json()
    if not data or not data.get("email") or not data.get("password"):
        return jsonify({"error": "Missing email or password"}), 400

    user_repo = UserRepository()
    user = user_repo.get_by_email(data.get("email"))
    
    if user and check_password_hash(user.password_hash, data.get("password")):
        flask_session["user_id"] = user.id
        return jsonify({"success": True, "user_id": user.id}), 200
    
    return jsonify({"error": "Invalid credentials"}), 401

@bp.route("/logout", methods=["POST"])
def logout():
    flask_session.clear()
    return jsonify({"success": True})