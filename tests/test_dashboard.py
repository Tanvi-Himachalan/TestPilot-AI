from database import save_test_cases


def test_summary_matches_execution(client, db_path):
    case = {"title": "t", "type": "negative", "input": {"signal": "torque", "value": 70},
            "expected": "RUN"}  # deliberately wrong expectation: simulator says STOP
    ids = save_test_cases(db_path, "requirement", [case, {**case, "expected": "STOP"}])
    client.post("/api/tests/run", json={"ids": ids})
    data = client.get("/api/dashboard/summary").get_json()
    assert (data["total"], data["passed"], data["failed"]) == (2, 1, 1)
    assert len(data["failures"]) == 1 and data["history"][0]["failed"] == 1


def test_insights_without_key(client):
    assert client.post("/api/dashboard/insights").status_code == 503
