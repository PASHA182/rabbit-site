# сайт про кроликов

Каталог пород, калькулятор кормления, гайд по уходу, квиз, галерея с лайками, мини-игра.

**Стек:** React + Vite · FastAPI · SQLite · Docker

## Структура

```
rabbit-site/
├── app/                  # бэкенд (FastAPI)
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── schemas.py
│   ├── crud.py
│   └── routers/rabbits.py
├── frontend/             # React + Vite
│   ├── public/images/    # breeds/, quiz/ (список файлов: IMAGES.md)
│   └── src/              # components/, hooks/, data/, api/, styles/
├── uploads/              # фото из галереи
├── Dockerfile
├── docker-compose.yml
└── requirements.txt
```

## Запуск

### Docker

```bash
docker compose up --build
```

http://127.0.0.1:8000 · остановить: `docker compose down` · сбросить данные: `docker compose down -v`

### Разработка (два терминала)

```bash
# 1. бэкенд
python -m venv venv
venv\Scripts\Activate.ps1        # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload    # :8000
```

```bash
# 2. фронтенд
cd frontend
npm install
npm run dev                      # :5173, прокси /api и /uploads на :8000
```

### Прод (один порт)

```bash
cd frontend && npm install && npm run build && cd ..
uvicorn app.main:app             # сайт и API на :8000
```

## API

Swagger: `/docs`

| Метод | Путь | Описание |
|---|---|---|
| GET | `/api/rabbits` | список кроликов, лайки, `liked_by_me` |
| POST | `/api/rabbits` | добавить (multipart: `name`, `description`, `photo` до 3 МБ) |
| POST | `/api/rabbits/{id}/like` | поставить или снять лайк, заголовок `X-Client-Id` (UUID) |

## Данные

SQLite (`rabbits.db`) + `uploads/`; в Docker лежат в томе `/data` (`DATA_DIR`).
Таблицы: `rabbits`, `likes` (PK `rabbit_id + client_id`, один лайк на человека; `client_id` генерируется в браузере и хранится в localStorage).