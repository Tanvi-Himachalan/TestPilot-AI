"""Runs saved test cases with pytest and stores the results."""
import json
import os
import re
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

from database import connect, list_test_cases

BACKEND = Path(__file__).resolve().parent.parent


def run_pytest(cases):
    with tempfile.TemporaryDirectory() as folder:
        data, report = Path(folder, "cases.json"), Path(folder, "report.xml")
        data.write_text(json.dumps(cases), encoding="utf-8")
        env = {**os.environ, "TESTPILOT_CASES": str(data), "PYTHONPATH": str(BACKEND)}
        subprocess.run(
            [sys.executable, "-m", "pytest", str(BACKEND / "runner" / "test_generated.py"),
             "-q", "-p", "no:cacheprovider", f"--junitxml={report}"],
            env=env, cwd=folder, capture_output=True, timeout=60,
        )
        if not report.exists():
            raise RuntimeError("Pytest produced no report")
        results = []
        for node in ET.parse(report).iter("testcase"):
            match = re.search(r"case_(\d+)", node.get("name", ""))
            if not match:
                raise RuntimeError("Pytest could not run the cases")
            actual = node.find("./properties/property[@name='actual']")
            if node.find("skipped") is not None:
                status = "SKIP"
            elif node.find("failure") is not None or node.find("error") is not None:
                status = "FAIL"
            else:
                status = "PASS"
            results.append({"test_case_id": int(match[1]), "status": status,
                            "actual": None if actual is None else actual.get("value")})
        return results


def execute(db_path, ids):
    cases = [c for c in list_test_cases(db_path) if c["id"] in ids]
    if not cases:
        return []
    results = run_pytest(cases)
    with connect(db_path) as conn:
        conn.executemany(
            "INSERT INTO executions (test_case_id, status, actual) "
            "VALUES (:test_case_id, :status, :actual)", results)
    return results
