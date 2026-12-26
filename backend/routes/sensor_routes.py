from flask import Blueprint, current_app, jsonify

from config import ROOT
from services import anomaly_service

bp = Blueprint("sensor", __name__)

DEFAULTS = {
    "DATA_PATH": ROOT / "data" / "ai4i2020.csv",
    "MODEL_PATH": ROOT / "backend" / "models" / "isolation_forest.joblib",
    "RESULTS_PATH": ROOT / "reports" / "anomaly_results.json",
}


def path_for(key):
    return current_app.config.get(key, DEFAULTS[key])


@bp.get("/sensors/anomalies")
def anomalies():
    return jsonify(anomaly_service.latest(path_for("RESULTS_PATH")))


@bp.post("/sensors/analyze")
def analyze():
    try:
        result = anomaly_service.analyze(
            path_for("DATA_PATH"), path_for("MODEL_PATH"), path_for("RESULTS_PATH"),
            current_app.config["DATABASE_PATH"])
    except anomaly_service.SensorError as error:
        return jsonify(error=str(error)), 409
    return jsonify(result)
