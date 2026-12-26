import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))
from app import create_app  # noqa: E402


@pytest.fixture
def db_path(tmp_path):
    return str(tmp_path / "test.db")  # tests never touch your real database


@pytest.fixture
def client(db_path):
    # blank key: tests must never call the real Groq API
    return create_app({"TESTING": True, "DATABASE_PATH": db_path,
                       "MODEL_PATH": db_path + ".joblib",
                       "RESULTS_PATH": db_path + ".json",
                       "DATA_PATH": db_path + ".csv",
                       "GROQ_API_KEY": ""}).test_client()
