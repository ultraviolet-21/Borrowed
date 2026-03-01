import csv
from app.db import SessionLocal
from app.models import User

CSV_FILE = "data/users.csv"

def load_users():
    session = SessionLocal()

    with open(CSV_FILE, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)

        for row in reader:
            # Optional: prevent duplicates
            existing = session.query(User).filter_by(email=row["email"]).first()
            if existing:
                continue

            user = User(
                name=row["name"],
                email=row["email"],
                password_hash=row["password_hash"]
            )

            session.add(user)

        session.commit()
        session.close()

    print("Users loaded successfully!")

if __name__ == "__main__":
    load_users()