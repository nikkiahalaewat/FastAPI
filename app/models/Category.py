from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database.connection import Base


class Category(Base):
    __tablename__ = "categories"

    category_id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(100), unique=True, nullable=False)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime)


    