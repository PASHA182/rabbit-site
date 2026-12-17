from pydantic import BaseModel


class RabbitOut(BaseModel):
    id: int
    name: str
    description: str
    photo: str
    emoji: str
    likes: int
    liked_by_me: bool = False


class LikeResult(BaseModel):
    id: int
    likes: int
    liked: bool
