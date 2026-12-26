from services.log_service import parse, redact

LOG = """2026-01-01 10:00:00 INFO Drive started
2026-01-01 10:00:05 WARN Temperature high
2026-01-01 10:00:09 ERROR Sensor timeout after 30 ms
2026-01-01 10:00:12 ERROR Sensor timeout after 45 ms
"""


def test_counts_and_repeats():
    report = parse(LOG)
    assert report["counts"] == {"INFO": 1, "WARNING": 1, "ERROR": 2}
    assert report["repeated"] == [{"message": "Sensor timeout after # ms", "count": 2}]


def test_secrets_are_hidden():
    clean = redact("password=abc123 from 10.0.0.5 by a@b.com")
    assert "abc123" not in clean and "10.0.0.5" not in clean and "a@b.com" not in clean
