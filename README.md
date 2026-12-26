# TestPilot AI – Intelligent Industrial Software Testing Platform
A student project exploring AI-assisted testing and anomaly detection. Not affiliated with or endorsed by any company.

## Problem statement
Writing test cases by hand is slow, limits are easy to miss, and failures hide in sensor data and logs.

## Objectives
Turn requirements into reviewable test cases, execute them safely, detect unusual readings and summarize results.

## Features
- AI generation of positive, negative and boundary test cases
- Pytest execution with PASS/FAIL history
- Isolation Forest anomaly detection with evaluation
- Log analysis with repeated-error detection and AI suggestions
- Testing analytics dashboard and JSON reports

## Technology stack
React, Vite, Tailwind CSS, Axios, Recharts, Lucide · Flask, SQLite · Groq API · scikit-learn, Pandas, NumPy, Joblib · Pytest

## Folder structure
    TestPilot-AI/
    ├── frontend/src/   components, pages, services
    ├── backend/        app.py, config.py, database.py, routes, services, utils, runner, models
    ├── tests/          unit, boundary, negative, integration, end-to-end
    ├── scripts/        train_model.py, initialize_db.py
    ├── data/           dataset and sample log
    ├── reports/        analysis output
    └── docs/           guides

## Setup and documentation
- [Installation](docs/INSTALLATION.md): frontend, backend, environment, Groq, dataset, training, database, running, troubleshooting
- [Architecture](docs/ARCHITECTURE.md)
- [API](docs/API_DOCUMENTATION.md)
- [User guide](docs/USER_GUIDE.md)

## Testing
    .venv\Scripts\python.exe -m pytest tests

Groq calls are faked or disabled in tests. Anomaly tests use made-up data and do not measure real accuracy.

## Limitations
- The system under test is a simulation, and AI4I 2020 is a synthetic dataset.
- AI expectations and suggestions need human review.
- Past anomaly runs are stored but not shown in the interface.

## Screenshots
Add your own captures to `docs/screenshots/`: dashboard, test execution, sensor analysis, log analyzer.

## Future enhancements
Supervised failure classifier, anomaly history page, configurable simulator limits, CI with GitHub Actions, authentication.

## License
MIT
