"""Contract tests: every call in frontend/src/services/api.js has a matching route."""
import pytest

CALLS = [
    ("get", "/api/health"), ("get", "/api/dashboard/summary"),
    ("get", "/api/tests"), ("post", "/api/tests/generate"), ("post", "/api/tests/run"),
    ("get", "/api/sensors/anomalies"), ("post", "/api/sensors/analyze"),
    ("post", "/api/logs/analyze"),
]


@pytest.mark.parametrize("method,path", CALLS)
def test_frontend_call_has_backend_route(client, method, path):
    response = getattr(client, method)(path)
    assert response.status_code not in (404, 405, 500)
    assert response.is_json
