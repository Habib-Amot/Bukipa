from datetime import datetime
from sqlalchemy import Table, String, Column, Uuid, DateTime
from database.main import metadata

users = Table(
    'users', metadata,
    Column('id', Uuid(), primary_key=True, nullable=False, unique=True),
    Column('first_name', String(250), nullable=False),
    Column('last_name', String(250), nullable=True),
    Column('email', String(250), nullable=False, unique=True),
    Column('username', String(250), nullable=False, unique=True),
    Column('password', String(256), nullable=False),
    Column('created_on', DateTime(), default=datetime.now),
    Column('updated_on', DateTime(), default=datetime.now, onupdate=datetime.now)
)
