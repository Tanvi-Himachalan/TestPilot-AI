"""Fixed pytest file. Test cases arrive as JSON data; no AI-written code is ever run."""
import json
import os

import pytest

from services.drive_simulator import LIMITS, protection

with open(os.environ["TESTPILOT_CASES"], encoding="utf-8") as handle:
    CASES = json.load(handle)


@pytest.mark.parametrize("case", CASES, ids=[f"case_{c['id']}" for c in CASES])
def test_protection(case, record_property):
    signal, value = case["input"]["signal"], case["input"]["value"]
    if signal not in LIMITS:
        pytest.skip("Unsupported signal")
    actual = protection(signal, value)
    record_property("actual", actual)
    assert actual == case["expected"]
