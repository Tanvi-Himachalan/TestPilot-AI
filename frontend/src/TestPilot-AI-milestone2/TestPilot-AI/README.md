# TestPilot AI
Intelligent industrial software testing platform (student project, in progress).

## Run (milestone 1)
Backend, from the project root:

    python -m venv .venv
    source .venv/bin/activate      # Windows: .venv\Scripts\activate
    pip install -r backend/requirements.txt
    python backend/app.py

Frontend, in a second terminal:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Tests: `python -m pytest tests`
