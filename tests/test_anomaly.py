import numpy as np
import pandas as pd
import pytest

from services import anomaly_service as service


@pytest.fixture
def csv_path(tmp_path):
    """Small made-up data: tests the code, not the model's real accuracy."""
    rng = np.random.default_rng(1)
    frame = pd.DataFrame({name: rng.normal(100, 5, 200) for name in service.FEATURES})
    frame["UDI"] = range(1, 201)
    frame[service.LABEL] = [1] * 10 + [0] * 190
    path = tmp_path / "sample.csv"
    frame.to_csv(path, index=False)
    return path


def test_train_and_analyze(client, csv_path):
    config = client.application.config
    config["DATA_PATH"] = csv_path
    service.train(csv_path, config["MODEL_PATH"])
    response = client.post("/api/sensors/analyze")
    metrics = response.get_json()["metrics"]
    assert response.status_code == 200 and metrics["rows"] == 40
    total = sum(metrics[k] for k in ("true_positive", "false_positive", "false_negative", "true_negative"))
    assert total == 40
    assert client.get("/api/sensors/anomalies").get_json()["metrics"] == metrics


def test_analyze_without_model(client):
    assert client.post("/api/sensors/analyze").status_code == 409


def test_missing_columns(tmp_path):
    path = tmp_path / "bad.csv"
    path.write_text("a,b\n1,2\n")
    with pytest.raises(service.SensorError):
        service.split(path)
