"""System under test: a SIMULATED drive protection function (not real drive firmware)."""
LIMITS = {"temperature": 90, "torque": 60, "speed": 2500}


def protection(signal, value):
    return "STOP" if value > LIMITS[signal] else "RUN"
