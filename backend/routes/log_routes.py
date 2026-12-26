from flask import Blueprint, current_app, jsonify, request

from services import log_service
from utils.validators import validate_log_file

bp = Blueprint("log", __name__)


@bp.post("/logs/analyze")
def analyze():
    file = request.files.get("file")
    text = validate_log_file(file)
    config = current_app.config
    return jsonify(log_service.analyze(
        file.filename, text, config["DATABASE_PATH"],
        config["GROQ_API_KEY"], config["GROQ_MODEL"]))
