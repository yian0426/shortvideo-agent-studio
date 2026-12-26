from fastapi import APIRouter
from sqlalchemy import text

from app.core.redis import get_redis
from app.db.session import engine

router = APIRouter(tags=["health"])


@router.get("/health")
async def health() -> dict:
    services = {"database": "ok", "redis": "ok"}

    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
    except Exception as exc:  # pragma: no cover - depends on runtime env
        services["database"] = f"error: {type(exc).__name__}"

    try:
        await get_redis().ping()
    except Exception as exc:  # pragma: no cover - depends on runtime env
        services["redis"] = f"error: {type(exc).__name__}"

    status = "ok" if all(v == "ok" for v in services.values()) else "degraded"
    return {"status": status, "services": services}
