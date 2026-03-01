from backend.app.db import SessionLocal
from backend.app.models import User, Post

from sqlalchemy import select, and_
from typing import List, Optional
import datetime


class UserRepository:
    """Repository class for managing Users"""

    class RepositoryError(Exception):
        pass

    def __init__(self, user_id: int):
        self.user_id = user_id

    # -----------------------
    # User methods
    # -----------------------
    def get_user_by_email(self, email) -> Optional[User]:
        with SessionLocal() as session:
            stmt = select(User).where(User.email == email)
            return session.execute(stmt).scalar_one_or_none()
    
    # def check_user(self, email, password) -> Optional[User]:
    #     with SessionLocal as session:
    #         stmt = select(User).where(User.email == email)
    #         if stmt and check_password_hash(password)

    def get_user(self) -> Optional[User]:
        """Return the User object for this repository's user_id."""
        with SessionLocal() as session:
            stmt = select(User).where(User.id == self.user_id)
            return session.execute(stmt).scalar_one_or_none()

    @staticmethod
    def create_user(name: str, email: str, hashed_password: str) -> User:
        """Create a new user and return it."""
        with SessionLocal() as session:
            new_user = User(name=name, email=email, password_hash=hashed_password)
            session.add(new_user)
            session.commit()
            session.refresh(new_user)
            return new_user
        
    @staticmethod
    def create_post(
        category: str,
        post_text: str,
        created_at: datetime,
        expires_at: datetime,
        status: str,
        user_id: int
    ) -> Post:
        """Create a post and return it."""
        with SessionLocal() as session:
            new_post = Post(
                category=category,
                post_text=post_text,
                created_at=created_at,
                expires_at=expires_at,
                status=status,
                user_id=user_id
            )

            session.add(new_post)
            session.commit()
            session.refresh(new_post)

            return new_post