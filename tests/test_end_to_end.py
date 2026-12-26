"""Requirement -> generation -> execution -> dashboard, with the AI call replaced."""
import json

from services import ai_service

CASES = [("positive", 25, "RUN"), ("boundary", 90, "RUN"), ("negative", 85, "STOP")]


def test_requirement_to_dashboard(client, monkeypatch):
    reply = json.dumps({"test_cases": [
        {"title": f"t{v}", "type": t, "signal": "temperature", "value": v, "expected": e}
        for t, v, e in CASES]})
    monkeypatch.setattr(ai_service, "generate_cases", lambda *_: ai_service.parse_cases(reply))

    made = client.post("/api/tests/generate", json={"requirement": "Stop above 90 degrees C."})
    ids = [c["id"] for c in made.get_json()["test_cases"]]
    assert client.post("/api/tests/run", json={"ids": ids}).status_code == 200

    summary = client.get("/api/dashboard/summary").get_json()
    assert (summary["total"], summary["passed"], summary["failed"]) == (3, 2, 1)
    assert summary["failures"][0]["actual"] == "RUN"
