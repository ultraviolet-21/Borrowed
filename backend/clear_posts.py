from app.db import SessionLocal
from app.models import Post

def clear_posts():
    session = SessionLocal()

    # Delete all rows
    session.query(Post).delete()

    session.commit()
    session.close()

    print("All posts deleted successfully.")

if __name__ == "__main__":
    clear_posts()