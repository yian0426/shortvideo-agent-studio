from fastapi.testclient import TestClient

from app.main import app


def test_app_health_route_registered() -> None:
    schema = app.openapi()
    assert "/api/health" in schema["paths"]


def test_openapi_schema() -> None:
    client = TestClient(app)
    resp = client.get("/openapi.json")
    assert resp.status_code == 200
    assert resp.json()["info"]["title"]
