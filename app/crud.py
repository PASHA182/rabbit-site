from .schemas import RabbitOut


def list_rabbits(con, client_id: str | None = None) -> list[RabbitOut]:
    rows = con.execute(
        """SELECT r.id, r.name, r.description, r.photo, r.emoji,
                  (SELECT COUNT(*) FROM likes l WHERE l.rabbit_id = r.id) AS likes,
                  CASE WHEN ? IS NULL THEN 0 ELSE EXISTS(
                      SELECT 1 FROM likes mine
                      WHERE mine.rabbit_id = r.id AND mine.client_id = ?
                  ) END AS liked_by_me
           FROM rabbits r
           ORDER BY likes DESC, r.id DESC""",
        (client_id, client_id),
    ).fetchall()
    return [RabbitOut(**dict(row)) for row in rows]


def rabbit_out(con, rabbit_id: int, client_id: str | None = None) -> RabbitOut | None:
    row = con.execute(
        """SELECT r.id, r.name, r.description, r.photo, r.emoji,
                  (SELECT COUNT(*) FROM likes l WHERE l.rabbit_id = r.id) AS likes,
                  CASE WHEN ? IS NULL THEN 0 ELSE EXISTS(
                      SELECT 1 FROM likes mine
                      WHERE mine.rabbit_id = r.id AND mine.client_id = ?
                  ) END AS liked_by_me
           FROM rabbits r WHERE r.id = ?""",
        (client_id, client_id, rabbit_id),
    ).fetchone()
    return RabbitOut(**dict(row)) if row else None


def toggle_like(con, rabbit_id: int, client_id: str) -> tuple[int, bool] | None:
    """Одна транзакция: проверка, переключение и подсчёт лайков."""
    con.execute("BEGIN IMMEDIATE")
    try:
        if con.execute("SELECT 1 FROM rabbits WHERE id = ?", (rabbit_id,)).fetchone() is None:
            con.rollback()
            return None

        existing = con.execute(
            "SELECT 1 FROM likes WHERE rabbit_id = ? AND client_id = ?",
            (rabbit_id, client_id),
        ).fetchone()
        if existing:
            con.execute(
                "DELETE FROM likes WHERE rabbit_id = ? AND client_id = ?",
                (rabbit_id, client_id),
            )
            liked = False
        else:
            con.execute(
                "INSERT INTO likes (rabbit_id, client_id) VALUES (?, ?)",
                (rabbit_id, client_id),
            )
            liked = True

        likes = con.execute(
            "SELECT COUNT(*) FROM likes WHERE rabbit_id = ?", (rabbit_id,)
        ).fetchone()[0]
        con.commit()
        return likes, liked
    except Exception:
        con.rollback()
        raise


def create_rabbit(con, name: str, description: str, photo_url: str) -> RabbitOut:
    cursor = con.execute(
        "INSERT INTO rabbits (name, description, photo) VALUES (?, ?, ?)",
        (name, description, photo_url),
    )
    con.commit()
    return rabbit_out(con, cursor.lastrowid)
