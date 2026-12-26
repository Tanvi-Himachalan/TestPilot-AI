import json

import pytest

from services import ai_service

GOOD = {"title": "At limit", "type": "boundary", "signal": "temperature", "value": 90, "expected": "RUN"}


def reply(*cases):
    return json.dumps({"test_cases": list(cases)})


def test_invalid_cases_are_dropped():
    bad = [{**GOOD, "value": "90"}, {**GOOD, "expected": "import os"}, {**GOOD, "type": "x"}, "text"]
    assert len(ai_service.parse_cases(reply(GOOD, *bad))) == 1


@pytest.mark.parametrize("text", ["not json", "[]", '{"test_cases": 5}', reply()])
def test_unusable_reply_raises(text):
    with pytest.raises(ai_service.AIError):
        ai_service.parse_cases(text)


def test_generate_saves_cases(client, monkeypatch):
    monkeypatch.setattr(ai_service, "generate_cases", lambda *_: ai_service.parse_cases(reply(GOOD)))
    body = {"requirement": "Stop when temperature exceeds 90 C."}
    assert client.post("/api/tests/generate", json=body).status_code == 201
    assert len(client.get("/api/tests").get_json()["test_cases"]) == 1
