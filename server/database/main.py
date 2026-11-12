import os
from dotenv import load_dotenv

from fastapi import status
from fastapi.exceptions import HTTPException

from sqlalchemy import MetaData
from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError

load_dotenv()

DATABASE_NAME=os.environ["DATABASE_NAME"]
DATABASE_HOST=os.environ["DATABASE_HOST"]
DATABASE_PORT=os.environ["DATABASE_PORT"]
DATABASE_USERNAME=os.environ["DATABASE_USERNAME"]
DATABASE_PASSWORD=os.environ["DATABASE_PASSWORD"]

metadata = MetaData()
db_engine = None

# checks if there are connection pool available else it creates new ones
def get_engine():
    global db_engine
    db_engine = create_engine(
        f"postgresql+psycopg://{DATABASE_USERNAME}:{DATABASE_PASSWORD}@{DATABASE_HOST}:{DATABASE_PORT}/{DATABASE_NAME}", 
        pool_size=5, max_overflow=10, pool_pre_ping=True
    ) if db_engine is None else db_engine

    return db_engine


# returns a fresh and valid connection from the connection pool available
def get_db_connection():
    try:
        connection = get_engine().connect()

    except OperationalError, Exception:
        print("Error occured")
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE)

    try:
        yield connection
    finally:
        connection.close()
