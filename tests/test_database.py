import sqlite3

import pytest

from database import save_test_cases

CASE = {"title": "At limit", "type": "boundary", "input": 90, "expected": "run"}


def test_new_database_is_empty(client):
    assert client.get("/api/tests").get_json() == {"test_cases": []}


def test_saved_case_is_returned(client, db_path):
    save_test_cases(db_path, "Stop above 90 C", [CASE])
    saved = client.get("/api/tests").get_json()["test_cases"][0]
    assert (saved["title"], saved["input"], saved["status"]) == ("At limit", 90, None)


def test_bad_type_saves_nothing(client, db_path):
    with pytest.raises(sqlite3.IntegrityError):
        save_test_cases(db_path, "Stop above 90 C", [CASE, {**CASE, "type": "other"}])
    assert client.get("/api/tests").get_json()["test_cases"] == []
