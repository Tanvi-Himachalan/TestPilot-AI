# Installation
Requires Python 3.10+, Node.js 18+ and Git. Commands are for Windows PowerShell, from the project root.
On macOS/Linux use `.venv/bin/python` in place of `.venv\Scripts\python.exe`.

## Backend
    python -m venv .venv
    .venv\Scripts\python.exe -m pip install -r backend/requirements.txt
    copy .env.example .env

Skip the last line if you already have a `.env`, because it would overwrite your key.

## Groq API
Create a key at https://console.groq.com and set `GROQ_API_KEY` in `.env`. Never commit it.
`GROQ_MODEL` selects the model; check Groq's deprecation page if requests start failing.

## Dataset and model
Download from https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset
and place `ai4i2020.csv` in `data/`. Then:

    .venv\Scripts\python.exe scripts/train_model.py

## Database
Created automatically on startup, or: `.venv\Scripts\python.exe scripts/initialize_db.py`

## Run
    .venv\Scripts\python.exe backend/app.py      # terminal 1, port 5055
    cd frontend; npm install; npm run dev        # terminal 2, port 5173

## Troubleshooting
- **ModuleNotFoundError:** you are not using the `.venv` Python shown above.
- **Cannot reach the backend:** start Flask; check the port matches `frontend/vite.config.js`.
- **GROQ_API_KEY is missing:** `.env` must be in the project root. Restart the backend.
- **Model not trained / dataset not found:** follow "Dataset and model".
- **Not Found on port 5055:** use `/api/health`; the app itself is on port 5173.
