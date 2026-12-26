"""Isolation Forest training and analysis on the AI4I 2020 dataset."""
import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.metrics import confusion_matrix, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split

from database import connect

FEATURES = ["Air temperature [K]", "Process temperature [K]", "Rotational speed [rpm]",
            "Torque [Nm]", "Tool wear [min]"]
LABEL = "Machine failure"


class SensorError(Exception):
    pass


def split(data_path):
    """Return the same 80/20 split every time, so evaluation uses unseen rows."""
    if not Path(data_path).exists():
        raise SensorError("Dataset not found. Put ai4i2020.csv in the data folder.")
    frame = pd.read_csv(data_path)
    missing = [c for c in ["UDI", *FEATURES, LABEL] if c not in frame.columns]
    if missing:
        raise SensorError(f"Dataset is missing columns: {', '.join(missing)}")
    return train_test_split(frame, test_size=0.2, random_state=42, stratify=frame[LABEL])


def train(data_path, model_path):
    train_rows, _ = split(data_path)
    # Labels are NOT used for fitting. contamination = share of rows expected to be unusual.
    model = IsolationForest(n_estimators=200, contamination=0.035, random_state=42)
    model.fit(train_rows[FEATURES])
    Path(model_path).parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, model_path)


def analyze(data_path, model_path, results_path, db_path):
    if not Path(model_path).exists():
        raise SensorError("Model not trained. Run: python scripts/train_model.py")
    _, rows = split(data_path)
    rows = rows.sort_values("UDI")
    model = joblib.load(model_path)  # only load model files you trained yourself
    flags = model.predict(rows[FEATURES]) == -1
    scores = -model.score_samples(rows[FEATURES])  # higher = more unusual
    truth = rows[LABEL]
    tn, fp, fn, tp = confusion_matrix(truth, flags, labels=[0, 1]).ravel()
    readings = [
        {"id": int(i), "air_temp": float(a), "torque": float(t), "rpm": float(r),
         "score": round(float(s), 4), "is_anomaly": bool(f)}
        for i, a, t, r, s, f in zip(rows["UDI"], rows[FEATURES[0]], rows[FEATURES[3]],
                                    rows[FEATURES[2]], scores, flags)
    ]
    metrics = {
        "rows": len(rows), "anomalies": int(flags.sum()), "failures": int(truth.sum()),
        "precision": round(float(precision_score(truth, flags, zero_division=0)), 3),
        "recall": round(float(recall_score(truth, flags, zero_division=0)), 3),
        "f1": round(float(f1_score(truth, flags, zero_division=0)), 3),
        "true_positive": int(tp), "false_positive": int(fp),
        "false_negative": int(fn), "true_negative": int(tn),
    }
    result = {"readings": readings, "metrics": metrics}
    Path(results_path).parent.mkdir(parents=True, exist_ok=True)
    Path(results_path).write_text(json.dumps(result), encoding="utf-8")
    with connect(db_path) as conn:
        conn.executemany(
            "INSERT INTO anomalies (air_temp, torque, rpm, score) "
            "VALUES (:air_temp, :torque, :rpm, :score)",
            [r for r in readings if r["is_anomaly"]])
    return result


def latest(results_path):
    path = Path(results_path)
    if not path.exists():
        return {"readings": [], "metrics": None}
    return json.loads(path.read_text(encoding="utf-8"))
