import csv
from datetime import datetime
import os

from app.db import SessionLocal
from app.models import Post

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_FILE = os.path.join(BASE_DIR, "data", "posts.csv")

DATETIME_FORMAT = "%Y-%m-%d %H:%M:%S"

def load_posts():
    session = SessionLocal()

    with open(CSV_FILE, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)

        for row in reader:

            post = Post(
                category=row["category"].strip(),
                post_text=row["post_text"].strip(),
                post_desc=(row.get("post_desc") or "").strip(),
                created_at=datetime.strptime(row["created_at"].strip(), DATETIME_FORMAT),
                expires_at=datetime.strptime(row["expires_at"].strip(), DATETIME_FORMAT),
                status=row["status"].strip(),
                user_id=int(row["user_id"])
            )

            session.add(post)

        session.commit()
        session.close()

    print("Posts loaded successfully!")

if __name__ == "__main__":
    load_posts()