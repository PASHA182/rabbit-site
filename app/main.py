from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles

from .config import FRONTEND_DIST, UPLOADS_DIR
from .database import init_db
from .routers.rabbits import router as rabbits_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="сайт про кроликов", lifespan=lifespan)

app.include_router(rabbits_router)


@app.api_route(
    "/api/{path:path}",
    methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    include_in_schema=False,
)
def unknown_api(path: str):
    raise HTTPException(404, "Не найдено")


app.mount("/uploads", StaticFiles(directory=UPLOADS_DIR), name="uploads")

# Собранный фронт раздаётся тем же процессом, если dist существует.
if (FRONTEND_DIST / "index.html").exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
