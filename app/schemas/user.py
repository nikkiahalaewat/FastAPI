from typing import Optional

from pydantic import BaseModel, EmailStr
from requests import Session

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str= "user"



class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
class UserFetch(BaseModel):
    name:str
    email:EmailStr
    password:str
    role:str

class DeleteUser(BaseModel):
    user_id:int    