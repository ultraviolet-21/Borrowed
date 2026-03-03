import csv
from datetime import datetime
import os

from app.db import SessionLocal
from app.models import Post

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Ensure this matches your actual file structure
CSV_FILE = os.path.join(BASE_DIR, "data", "posts.csv")

DATETIME_FORMAT = "%Y-%m-%d %H:%M:%S"

def load_posts():
    session = SessionLocal()

    try:
        with open(CSV_FILE, newline="", encoding="utf-8") as file:
            reader = csv.DictReader(file)

            for row in reader:
                # Helper function to handle empty strings and whitespace
                def clean(field):
                    val = row.get(field)
                    if val is None or val.strip() == "" or val.lower() == "none":
                        return None
                    return val.strip()

                post = Post(
                    post_type=clean("post_type"),
                    category=clean("category"),
                    post_text=clean("post_text"),
                    item_name=clean("item_name"),
                    brand=clean("brand"),
                    material=clean("material"),
                    condition=clean("condition"),
                    post_desc=clean("post_desc"),
                    status=clean("status") or "open",
                    user_id=int(row["user_id"]) if row.get("user_id") else None,
                    created_at=datetime.strptime(row["created_at"].strip(), DATETIME_FORMAT),
                    expires_at=datetime.strptime(row["expires_at"].strip(), DATETIME_FORMAT)
                )

                session.add(post)

            session.commit()
            print("Posts loaded successfully!")

    except Exception as e:
        session.rollback()
        print(f"Error seeding posts: {e}")
    finally:
        session.close()

if __name__ == "__main__":
    load_posts()