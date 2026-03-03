# backend/create_tables.py
import sys
import os

# This line tells Python to look inside the 'backend' folder for imports
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

# Change this from 'app.db' to 'app.init_db' (or just 'init_db' if using the path above)
try:
    from app.init_db import init_db
except ImportError:
    from init_db import init_db

if __name__ == "__main__":
    init_db()