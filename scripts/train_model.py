"""Train the Isolation Forest and save it to backend/models."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "backend"))
from services.anomaly_service import SensorError, train  # noqa: E402

try:
    train(ROOT / "data" / "ai4i2020.csv", ROOT / "backend" / "models" / "isolation_forest.joblib")
except SensorError as error:
    sys.exit(str(error))
print("Model trained and saved.")
