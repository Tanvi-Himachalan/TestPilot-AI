from flask import Blueprint, current_app, jsonify, request

from database import list_history, list_test_cases, save_test_cases
from services import ai_service, test_service

from utils.validators import validate_ids, validate_requirement

bp = Blueprint("test", __name__)


@bp.get("/tests")
def list_tests():
    return jsonify(test_cases=list_test_cases(current_app.config["DATABASE_PATH"]))


@bp.post("/tests/generate")
def generate():
    requirement = validate_requirement(request.get_json(silent=True))
    config = current_app.config
    try:
        cases = ai_service.generate_cases(requirement, config["GROQ_API_KEY"], config["GROQ_MODEL"])
    except ai_service.AIError as error:
        return jsonify(error=str(error)), error.status
    ids = save_test_cases(config["DATABASE_PATH"], requirement, cases)
    saved = [c for c in list_test_cases(config["DATABASE_PATH"]) if c["id"] in ids]
    return jsonify(test_cases=saved[::-1]), 201


@bp.post("/tests/run")
def run():
    ids = validate_ids(request.get_json(silent=True))
    results = test_service.execute(current_app.config["DATABASE_PATH"], ids)
    if not results:
        return jsonify(error="None of those test cases exist."), 404
    return jsonify(results=results)


@bp.get("/tests/history")
def history():
    return jsonify(history=list_history(current_app.config["DATABASE_PATH"]))
