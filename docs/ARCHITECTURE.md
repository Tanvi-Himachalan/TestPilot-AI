# Architecture

```mermaid
flowchart LR
  UI[React + Vite] -->|/api proxy| API[Flask routes]
  API --> S[Services]
  S --> DB[(SQLite)]
  S --> G[Groq API]
  S --> P[Pytest subprocess]
  P --> SIM[Simulated drive]
  S --> M[Isolation Forest]
```

- **routes/** handle HTTP and validation; **services/** hold the logic.
- **Safe execution:** AI output is validated JSON. A fixed Pytest file reads it as data; AI code is never run.
- **System under test:** `drive_simulator.py` stops above 90 °C, 60 Nm or 2500 rpm. It is invented for this project.
- **ML:** Isolation Forest, 80/20 split, fitted without failure labels; labels are used only to evaluate.
- **Tables:** test_cases, executions, anomalies, log_reports.
- **Scope:** local, single user, no authentication. Do not expose it to a network.
