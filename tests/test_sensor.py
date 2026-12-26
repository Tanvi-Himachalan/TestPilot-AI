def test_no_results_before_analysis(client):
    assert client.get("/api/sensors/anomalies").get_json() == {"readings": [], "metrics": None}


def test_missing_model_is_explained(client):
    response = client.post("/api/sensors/analyze")
    assert response.status_code == 409 and "train_model" in response.get_json()["error"]
