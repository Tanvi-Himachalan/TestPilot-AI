"""Create the database tables. Safe to run more than once."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))
from config import Config  # noqa: E402
from database import init_db  # noqa: E402

init_db(Config.DATABASE_PATH)
print(f"Database ready: {Config.DATABASE_PATH}")
