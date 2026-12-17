import uuid
from pathlib import Path

from fastapi import APIRouter, File, Form, Header, HTTPException, UploadFile

from .. import crud
from ..config import ALLOWED_EXTENSIONS, MAX_PHOTO_SIZE, UPLOADS_DIR, detect_image_extension
from ..database import db_connection
from ..schemas import LikeResult, RabbitOut

router = APIRouter(prefix="/api/rabbits", tags=["rabbits"])


def parse_client_id(value: str | None, required: bool) -> str | None:
    if value is None or not value.strip():
        if required:
            raise HTTPException(400, "Нужен заголовок X-Client-Id с UUID")
        return None
    try:
        return str(uuid.UUID(value.strip()))
    except ValueError:
        raise HTTPException(400, "Некорректный X-Client-Id: ожидается UUID")


@router.get("", response_model=list[RabbitOut])
def get_rabbits(x_client_id: str | None = Header(None, alias="X-Client-Id")):
    client_id = parse_client_id(x_client_id, required=False)
    # Соединение открывается и закрывается в одном потоке с запросом.
    with db_connection() as con:
        return crud.list_rabbits(con, client_id)


@router.post("/{rabbit_id}/like", response_model=LikeResult)
def like_rabbit(
    rabbit_id: int,
    x_client_id: str | None = Header(None, alias="X-Client-Id"),
):
    client_id = parse_client_id(x_client_id, required=True)
    with db_connection() as con:
        result = crud.toggle_like(con, rabbit_id, client_id)
    if result is None:
        raise HTTPException(404, "Кролик не найден")
    likes, liked = result
    return LikeResult(id=rabbit_id, likes=likes, liked=liked)


@router.post("", response_model=RabbitOut)
async def add_rabbit(
    name: str = Form(""),
    description: str = Form(""),
    photo: UploadFile | None = File(None),
):
    name, description = name.strip(), description.strip()
    if not name or len(name) > 30:
        raise HTTPException(400, "Имя: от 1 до 30 символов")
    if len(description) > 200:
        raise HTTPException(400, "Описание: до 200 символов")

    photo_url = ""
    if photo and photo.filename:
        extension = Path(photo.filename).suffix.lower()
        if extension == ".jpeg":
            extension = ".jpg"
        if extension not in ALLOWED_EXTENSIONS:
            raise HTTPException(400, "Можно загрузить только jpg, jpeg, png, webp или gif")
        data = await photo.read(MAX_PHOTO_SIZE + 1)
        if len(data) > MAX_PHOTO_SIZE:
            raise HTTPException(400, "Фото больше 3 МБ")
        detected = detect_image_extension(data)
        if detected is None:
            raise HTTPException(400, "Файл не похож на картинку: проверьте содержимое")
        if detected != extension:
            raise HTTPException(400, "Расширение файла не соответствует формату картинки")

        UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
        filename = f"{uuid.uuid4().hex}{extension}"
        (UPLOADS_DIR / filename).write_bytes(data)
        photo_url = f"/uploads/{filename}"

    with db_connection() as con:
        return crud.create_rabbit(con, name, description, photo_url)
