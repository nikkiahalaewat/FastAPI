
from fastapi import APIRouter
from sqlalchemy import text

from app.database.connection import engine

router = APIRouter(
    prefix="/database",
    tags=["Database"]
)


@router.get("/check")
def check_database():

    try:
        with engine.connect() as connection:

            result = connection.execute(
                text("SELECT DATABASE()")
            )

            database_name = result.scalar_one()

        return {
            "message": "Database connected successfully",
            "database": database_name
        }

    except Exception as e:
        return {
            "message": "Database connection failed",
            "error": str(e)
        }
