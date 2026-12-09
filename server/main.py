from uuid import uuid6
from sqlalchemy.sql import select, insert
from fastapi import FastAPI, Depends
from sqlalchemy.engine import Connection
from fastapi import status, HTTPException

from models.user import users
from models.admin import admin
from schemas.auth import AuthSchema, AuthResponseSchema
from database.main import get_engine, metadata, get_db_connection

# register the model
metadata.create_all(get_engine())

app = FastAPI()


@app.post("/api/auth/login", response_model=AuthResponseSchema)
def login(data: AuthSchema, db_conn:Connection = Depends(get_db_connection)):
    username = data.username
    
    query = select(users).where(users.c.username==username)
    user = db_conn.execute(query).first()
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
    else:
        return {
            "message": "LOGIN SUCCESSFUL",
            "user": {
                "first_name": "amot",
                "last_name": "dev",
                "email": "amotthedev@gmail.com",
                "username": data.username
            },
            "tokens":{
                "refresh": "ertyuioiiuytrsaw34567",
                "access": "w45678ujnbw2"
            }
        }




