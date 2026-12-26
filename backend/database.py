"""SQLite schema, connections and test case queries."""
import json
import sqlite3
from contextlib import contextmanager
from pathlib import Path

SCHEMA = """
CREATE TABLE IF NOT EXISTS test_cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    requirement TEXT NOT NULL,
    title TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('positive', 'negative', 'boundary')),
    input TEXT NOT NULL,
    expected TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS executions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    test_case_id INTEGER NOT NULL REFERENCES test_cases(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('PASS', 'FAIL', 'SKIP')),
    actual TEXT,
    executed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS anomalies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    air_temp REAL, torque REAL, rpm REAL, score REAL,
    detected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS log_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    report TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
"""


@contextmanager
def connect(path):
    """Open a connection, commit on success, roll back on error, always close."""
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        with conn:
            yield conn
    finally:
        conn.close()


def init_db(path):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    with connect(path) as conn:
        conn.executescript(SCHEMA)


def save_test_cases(path, requirement, cases):
    # "?" placeholders keep user text from being run as SQL
    sql = "INSERT INTO test_cases (requirement, title, type, input, expected) VALUES (?, ?, ?, ?, ?)"
    with connect(path) as conn:
        return [conn.execute(sql, (requirement, c["title"], c["type"],
                                   json.dumps(c["input"]), json.dumps(c["expected"]))).lastrowid
                for c in cases]


def list_test_cases(path):
    sql = """SELECT t.*, e.status, e.actual FROM test_cases t
             LEFT JOIN executions e ON e.id =
                 (SELECT MAX(id) FROM executions WHERE test_case_id = t.id)
             ORDER BY t.id DESC"""
    with connect(path) as conn:
        rows = [dict(r) for r in conn.execute(sql)]
    for row in rows:
        row["input"] = json.loads(row["input"])
        row["expected"] = json.loads(row["expected"])
    return rows


def list_history(path):
    with connect(path) as conn:
        return [dict(r) for r in conn.execute("SELECT * FROM executions ORDER BY id DESC LIMIT 100")]
