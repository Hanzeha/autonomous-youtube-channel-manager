from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_returns_service_status() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "autonomous-youtube-channel-manager-api",
        "version": "0.2.0",
    }


def test_unknown_routes_are_not_exposed() -> None:
    response = client.get("/api/v1/youtube/private-analytics")

    assert response.status_code == 404
