
from typing import Optional
from pydantic import BaseModel


# Used when creating a category
class CategoryCreate(BaseModel):
    category_name: str
    description: str


# Used when updating both fields
class CategoryFetch(BaseModel):
    category_name: str
    description: str


# Used when updating selected fields
class CategoryUpdate(BaseModel):
    category_name: Optional[str] = None
    description: Optional[str] = None
