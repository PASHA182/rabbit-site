import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# Локально данные лежат рядом с проектом, в контейнере переменная указывает на /data.
data_dir = os.environ.get("DATA_DIR", "").strip()
DATA_DIR = Path(data_dir).expanduser() if data_dir else BASE_DIR

DB_PATH = DATA_DIR / "rabbits.db"
UPLOADS_DIR = DATA_DIR / "uploads"
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"

# Папки должны существовать до подключения SQLite и раздачи /uploads.
DATA_DIR.mkdir(parents=True, exist_ok=True)
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
MAX_PHOTO_SIZE = 3 * 1024 * 1024  # 3 МБ

# Сигнатуры подменяют расширение, поэтому проверяем и содержимое файла.
MAGIC_SIGNATURES = {
    b"\xff\xd8\xff": ".jpg",
    b"\x89PNG\r\n\x1a\n": ".png",
    b"GIF87a": ".gif",
    b"GIF89a": ".gif",
}


def detect_image_extension(data: bytes) -> str | None:
    """Возвращает расширение по сигнатуре или None для не-картинки."""
    for magic, extension in MAGIC_SIGNATURES.items():
        if data.startswith(magic):
            return extension
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    return None
