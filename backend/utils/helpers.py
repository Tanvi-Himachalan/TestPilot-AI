from flask import jsonify


def not_ready(milestone):
    """Honest answer for a valid request whose feature is not built yet."""
    return jsonify(error=f"This feature arrives in milestone {milestone}."), 501
