from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from routes import blueprints


def create_app(overrides=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    app.config.update(overrides or {})
    CORS(app, origins=[app.config["CORS_ORIGIN"]])
    for bp in blueprints:
        app.register_blueprint(bp, url_prefix="/api")

    @app.get("/api/health")
    def health():
        return jsonify(status="ok")

    @app.errorhandler(404)
    def not_found(_):
        return jsonify(error="Not found"), 404

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5000)
