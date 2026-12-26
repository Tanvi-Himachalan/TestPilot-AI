from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException

from config import Config
from database import init_db
from routes import blueprints
from utils.validators import ValidationError


def create_app(overrides=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    app.config.update(overrides or {})
    init_db(app.config["DATABASE_PATH"])
    CORS(app, origins=[app.config["CORS_ORIGIN"]])

    for bp in blueprints:
        app.register_blueprint(bp, url_prefix="/api")

    @app.get("/")
    def home():
        return jsonify(message="TestPilot AI backend is running")

    @app.get("/api/health")
    def health():
        return jsonify(status="ok")

    # Every error leaves the API in the same shape: {"error": "..."}
    @app.errorhandler(ValidationError)
    def invalid_input(error):
        return jsonify(error=str(error)), 400

    @app.errorhandler(HTTPException)
    def http_error(error):
        return jsonify(error=error.description), error.code

    @app.errorhandler(Exception)
    def unexpected(error):
        app.logger.exception(error)
        return jsonify(error="Unexpected server error"), 500

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5055)
