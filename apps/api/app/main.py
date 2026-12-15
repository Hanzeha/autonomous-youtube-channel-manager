"""Minimal, secure-by-default API entry point.

External integrations are intentionally not enabled until their OAuth and
credential-storage flows are implemented and reviewed.
"""
from __future__ import annotations

import os
from collections.abc import Sequence

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


def _allowed_origins() -> Sequence[str]:
    raw = os.getenv("CORS_ALLOWED_ORIGINS", "http://127.0.0.1:5173,http://localhost:5173")
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


app = FastAPI(
    title="Autonomous YouTube Channel Manager API",
    version="0.2.0",
    docs_url="/docs" if os.getenv("APP_ENV", "development") != "production" else None,
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(_allowed_origins()),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str


@app.get("/health", response_model=HealthResponse, tags=["system"])
async def health() -> HealthResponse:
    """Return process health without exposing environment or secret values."""
    return HealthResponse(
        status="ok",
        service="autonomous-youtube-channel-manager-api",
        version=app.version or "unknown",
    )
