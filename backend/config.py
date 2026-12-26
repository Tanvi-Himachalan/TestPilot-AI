import os
from pathlib import Path
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / ".env")


class Config:
    DATABASE_PATH = os.getenv("DATABASE_PATH", str(ROOT / "data" / "testpilot.db"))
    GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
    GROQ_MODEL = os.getenv("GROQ_MODEL", "")
    CORS_ORIGIN = os.getenv("CORS_ORIGIN", "http://localhost:5173")
    MAX_CONTENT_LENGTH = 5 * 1024 * 1024  # upload limit: 5 MB
