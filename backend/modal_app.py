"""
Modal backend: reads Google Sheets with a service account, caches a snapshot,
serves it as JSON, and serves the built React app.

Setup (once):
  pip install modal && modal setup
  modal secret create google-sheets GOOGLE_SERVICE_ACCOUNT_JSON="$(cat service-account.json)" SPREADSHEET_ID=<id>
Deploy:
  npm run build && modal deploy backend/modal_app.py

NOTE: scaffold for the demo — wire to the real sheet once the final data structure is provided.
"""
import json
import os

import modal

app = modal.App("premium-dashboard")
cache = modal.Dict.from_name("premium-dashboard-cache", create_if_missing=True)

image = (
    modal.Image.debian_slim()
    .pip_install("fastapi[standard]", "google-api-python-client", "google-auth")
    .add_local_dir("dist", "/assets")  # built frontend (npm run build)
)
secrets = [modal.Secret.from_name("google-sheets")]

# dataset name (used by the frontend) -> sheet range. Change here when the data structure changes.
DATASETS = {
    "clients": "Clients!A1:Z",
    "services": "Services!A1:Z",
    "appointments": "Appointments!A1:Z",
    "activity": "Activity!A1:Z",
    "metrics": "Metrics!A1:Z",
}


def _to_value(v: str):
    try:
        return float(v) if "." in v else int(v)
    except ValueError:
        return v


def read_sheets() -> dict:
    from google.oauth2.service_account import Credentials
    from googleapiclient.discovery import build

    creds = Credentials.from_service_account_info(
        json.loads(os.environ["GOOGLE_SERVICE_ACCOUNT_JSON"]),
        scopes=["https://www.googleapis.com/auth/spreadsheets.readonly"],  # read-only
    )
    sheets = build("sheets", "v4", credentials=creds, cache_discovery=False).spreadsheets()
    result = sheets.values().batchGet(
        spreadsheetId=os.environ["SPREADSHEET_ID"], ranges=list(DATASETS.values())
    ).execute()

    data = {}
    for name, block in zip(DATASETS, result["valueRanges"]):
        header, *rows = block.get("values", [[]])
        data[name] = [{h: _to_value(c) for h, c in zip(header, r)} for r in rows]
    return data


@app.function(image=image, secrets=secrets, schedule=modal.Cron("*/5 * * * *"))
def refresh():
    """Runs every 5 minutes: pull the sheets once and cache the snapshot."""
    for name, rows in read_sheets().items():
        cache[name] = rows


@app.function(image=image, secrets=secrets)
@modal.asgi_app()
def web():
    from fastapi import FastAPI, HTTPException
    from fastapi.staticfiles import StaticFiles

    api = FastAPI()

    @api.get("/api/data/{dataset}")
    def get_data(dataset: str):
        if dataset not in DATASETS:
            raise HTTPException(404, "Unknown dataset")
        if dataset not in cache:  # first request before the cron ran
            refresh.local()
        return cache[dataset]

    api.mount("/", StaticFiles(directory="/assets", html=True), name="frontend")
    return api
