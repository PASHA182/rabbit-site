import sqlite3
from contextlib import contextmanager

from .config import DB_PATH


@contextmanager
def db_connection():
    con = sqlite3.connect(DB_PATH, timeout=10)
    con.row_factory = sqlite3.Row
    # Каскадное удаление лайков работает только с включёнными внешними ключами.
    con.execute("PRAGMA foreign_keys = ON")
    try:
        yield con
    finally:
        con.close()


def init_db() -> None:
    with db_connection() as con:
        con.execute(
            """CREATE TABLE IF NOT EXISTS rabbits (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT NOT NULL DEFAULT '',
                photo TEXT NOT NULL DEFAULT '',
                emoji TEXT NOT NULL DEFAULT '🐰',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )"""
        )
        con.execute(
            """CREATE TABLE IF NOT EXISTS likes (
                rabbit_id INTEGER NOT NULL,
                client_id TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (rabbit_id, client_id),
                FOREIGN KEY (rabbit_id) REFERENCES rabbits(id) ON DELETE CASCADE
            )"""
        )
        if con.execute("SELECT COUNT(*) FROM rabbits").fetchone()[0] == 0:
            con.executemany(
                "INSERT INTO rabbits (name, description, emoji) VALUES (?, ?, ?)",
                [
                    ("Пушок", "Спит по 18 часов и ничего не стыдится", "🐰"),
                    ("Морковка", "Крадёт еду у хозяина прямо из рук", "🐇"),
                    ("Бублик", "Ложится в форме буханки, когда счастлив", "🐰"),
                ],
            )
        con.commit()
