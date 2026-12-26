import pytest

from database import save_test_cases
from services.drive_simulator import protection


@pytest.mark.parametrize("value,expected", [(89.9, "RUN"), (90, "RUN"), (90.1, "STOP")])
def test_temperature_boundary(value, expected):
    assert protection("temperature", value) == expected


def test_run_records_pass_and_fail(client, db_path):
    case = {"title": "t", "type": "boundary", "input": {"signal": "temperature", "value": 85},
            "expected": "RUN"}
    ids = save_test_cases(db_path, "requirement", [case, {**case, "expected": "STOP"}])
    results = client.post("/api/tests/run", json={"ids": ids}).get_json()["results"]
    status = {r["test_case_id"]: r["status"] for r in results}
    assert [status[i] for i in ids] == ["PASS", "FAIL"]
    assert len(client.get("/api/tests/history").get_json()["history"]) == 2


def test_unknown_id(client):
    assert client.post("/api/tests/run", json={"ids": [999]}).status_code == 404
