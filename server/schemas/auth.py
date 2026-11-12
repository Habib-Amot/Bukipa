from schemas.user import UserSchema
from pydantic import BaseModel

class TokenSchema(BaseModel):
    access: str
    refresh: str


class AuthSchema(BaseModel):
    username: str
    password: str


class AuthResponseSchema(BaseModel):
    message: str
    user: UserSchema
    tokens: TokenSchema

