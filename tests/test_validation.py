import io

import pytest


@pytest.mark.parametrize("length,status", [(9, 400), (10, 503), (2000, 503), (2001, 400)])
def test_requirement_length_boundaries(client, length, status):
    response = client.post("/api/tests/generate", json={"requirement": "a" * length})
    assert response.status_code == status


@pytest.mark.parametrize("ids", [[], [0], [-1], [True], ["1"], "1", list(range(1, 102))])
def test_invalid_ids_are_rejected(client, ids):
    assert client.post("/api/tests/run", json={"ids": ids}).status_code == 400


@pytest.mark.parametrize("name,content,status", [
    ("app.log", b"ERROR boom", 200),
    ("app.pdf", b"ERROR boom", 400),
    ("app.log", b"   ", 400),
])
def test_log_upload(client, name, content, status):
    data = {"file": (io.BytesIO(content), name)}
    assert client.post("/api/logs/analyze", data=data).status_code == status


def test_wrong_method_returns_json(client):
    response = client.get("/api/tests/run")
    assert response.status_code == 405
    assert "error" in response.get_json()
