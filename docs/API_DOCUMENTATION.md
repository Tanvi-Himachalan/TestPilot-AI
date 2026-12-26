# API
Base URL: `http://127.0.0.1:5055/api`. Errors are `{"error": "message"}`.

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | /health | | status |
| GET | /tests | | test_cases |
| POST | /tests/generate | `{"requirement": "10-2000 chars"}` | 201, test_cases |
| POST | /tests/run | `{"ids": [1, 2]}` (1-100) | results |
| GET | /tests/history | | history (latest 100) |
| GET | /sensors/anomalies | | readings, metrics (latest run) |
| POST | /sensors/analyze | | readings, metrics |
| POST | /logs/analyze | form field `file` (.txt/.log, 5 MB) | counts, repeated, analysis, steps |
| GET | /dashboard/summary | | counts, history, readings, failures |
| POST | /dashboard/insights | | insights |

Status codes: 400 invalid input, 404 not found, 409 model or dataset missing, 413 file too large,
422 no usable AI cases, 429 rate limit, 502 Groq failure, 503 key missing.
