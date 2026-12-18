from email import header, message
import email
from email.policy import default
from unicodedata import category
from unittest import result
from app.routers import users
from fastapi import Body, FastAPI, HTTPException
from pydantic import BaseModel, EmailStr
from app.routers import database
from fastapi.middleware.cors import CORSMiddleware
from app.routers import database, users,Category

app = FastAPI(
    title="Knowledge Base API",
    version="1.0.0"
)
#ADD MIddleware for logging requests and responses from react frontend to backend and backend to frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ "http://localhost:5173",
    "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Register database router important here
app.include_router(database.router)
app.include_router(users.router)
app.include_router(Category.router)
