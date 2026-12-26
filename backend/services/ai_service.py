"""Groq test case generation. AI output is treated as data: validated, never executed."""
import json
import math

import groq

DEFAULT_MODEL = "openai/gpt-oss-120b"
PROMPT = """You design black-box tests for a motor drive protection function.
Signals: temperature (deg C), torque (Nm), speed (rpm). For each input the drive must RUN or STOP.
Derive expected results ONLY from the user's requirement. Reply with JSON:
{"test_cases":[{"title":str,"type":"positive|negative|boundary",
"signal":"temperature|torque|speed","value":number,"expected":"RUN|STOP"}]}
Give 6 to 10 cases covering all three types, including values just below, at and just above each limit.
If the requirement is not about these signals, return {"test_cases":[]}."""


class AIError(Exception):
    def __init__(self, message, status=502):
        super().__init__(message)
        self.status = status


def parse_cases(text):
    """Keep only well-formed cases; drop everything else."""
    try:
        items = json.loads(text)["test_cases"]
        assert isinstance(items, list)
    except (ValueError, KeyError, TypeError, AssertionError):
        raise AIError("The AI returned an unreadable answer. Try again.")
    cases = []
    for item in items[:20]:
        if not isinstance(item, dict):
            continue
        title, value = item.get("title"), item.get("value")
        if (isinstance(title, str) and title.strip()
                and item.get("type") in ("positive", "negative", "boundary")
                and item.get("signal") in ("temperature", "torque", "speed")
                and item.get("expected") in ("RUN", "STOP")
                and type(value) in (int, float) and math.isfinite(value)):
            cases.append({"title": title.strip()[:120], "type": item["type"],
                          "input": {"signal": item["signal"], "value": value},
                          "expected": item["expected"]})
    if not cases:
        raise AIError("No usable test cases. Describe a temperature, torque or speed rule.", 422)
    return cases


def generate_cases(requirement, api_key, model):
    if not api_key:
        raise AIError("GROQ_API_KEY is missing. Add it to .env and restart the backend.", 503)
    try:
        client = groq.Groq(api_key=api_key, timeout=30, max_retries=1)
        reply = client.chat.completions.create(
            model=model or DEFAULT_MODEL,
            messages=[{"role": "system", "content": PROMPT},
                      {"role": "user", "content": requirement}],
            response_format={"type": "json_object"},
            temperature=0.2,
        )
    except groq.AuthenticationError:
        raise AIError("Groq rejected the API key.")
    except groq.RateLimitError:
        raise AIError("Groq rate limit reached. Wait a minute and retry.", 429)
    except groq.APIError:
        raise AIError("Groq request failed. Check your internet connection and GROQ_MODEL.")
    return parse_cases(reply.choices[0].message.content)
