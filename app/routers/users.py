from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.user import  User
from fastapi import HTTPException

from sqlalchemy.exc import IntegrityError
from passlib.context import CryptContext
from app.schemas.user import UserCreate, UserUpdate,UserFetch,DeleteUser

router = APIRouter()
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

@router.get("/users")
def get_users(db: Session = Depends(get_db)):

    users = db.query(User).all()

    return [
        {
            "user_id": user.user_id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
        for user in users
    ]

@router.post("/users", status_code=201)
def create_user(payload: UserCreate, db: Session = Depends(get_db)):

    hashed_password = pwd_context.hash(payload.password)

    new_user = User(
        name=payload.name,
        email=payload.email,
        password_hash=hashed_password,
        role=payload.role
    )

    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Email already exists"
        )

    return {
        "message": "User created successfully",
        "user_id": new_user.user_id,
        "name": new_user.name,
        "email": new_user.email,
        "role": new_user.role
    }
@router.put("/users/{user_id}")
def update_user(
    user_id: int,
    update: UserUpdate,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.user_id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found."
        )

    if update.name is not None:
        user.name = update.name

    if update.email is not None:
        user.email = update.email

    if update.role is not None:
        user.role = update.role

    try:
        db.commit()
        db.refresh(user)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Email already exists."
        )

    return {
        "message": "User updated successfully",
        "user_id": user.user_id,
        "name": user.name,
        "email": user.email,
        "role": user.role
    }

@router.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Find user
    user = db.query(User).filter(
        User.user_id == user_id
    ).first()

    # Check whether user exists
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Delete user
    db.delete(user)
    db.commit()

    return {
        "message": "User deleted successfully",
        "user_id": user_id
    }

