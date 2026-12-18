
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.database.connection import get_db
from app.models.Category import Category
from app.schemas.Category import (
    CategoryCreate,
    CategoryFetch,
    CategoryUpdate
)

router = APIRouter()

# Get all categories
@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):

    categories = db.query(Category).all()

    return [
        {
            "category_id": c.category_id,
            "category_name": c.category_name,
            "description": c.description
        }
        for c in categories
    ]
@router.post("/categories")
def create_category(
    create: CategoryCreate,
    db: Session = Depends(get_db)
):
    new_category = Category(
        category_name=create.category_name,
        description=create.description
    )

    db.add(new_category)

    try:
        db.commit()
        db.refresh(new_category)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Category name already exists."
        )

    return {
        "category_id": new_category.category_id,
        "category_name": new_category.category_name,
        "description": new_category.description
    }


@router.put("/categories/{category_id}")
def update_category(
    category_id: int,
    update: CategoryFetch,
    db: Session = Depends(get_db)
):
    category = db.query(Category).filter(
        Category.category_id == category_id
    ).first()

    if not category:
        raise HTTPException(status_code=404, detail="Category not found.")

    category.category_name = update.category_name
    category.description = update.description

    try:
        db.commit()
        db.refresh(category)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Category name already exists."
        )

    return {
        "category_id": category.category_id,
        "category_name": category.category_name,
        "description": category.description
    }


@router.patch("/categories/{category_id}")
def patch_category(
    category_id: int,
    update: CategoryUpdate,
    db: Session = Depends(get_db)
):
    category = db.query(Category).filter(
        Category.category_id == category_id
    ).first()

    if not category:
        raise HTTPException(status_code=404, detail="Category not found.")

    if update.category_name is not None:
        category.category_name = update.category_name

    if update.description is not None:
        category.description = update.description

    try:
        db.commit()
        db.refresh(category)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Category name already exists."
        )

    return {
        "category_id": category.category_id,
        "category_name": category.category_name,
        "description": category.description
    }


@router.delete("/categories/{category_id}")
def delete_category(
    category_id: int,
    db: Session = Depends(get_db)
):
    category = db.query(Category).filter(
        Category.category_id == category_id
    ).first()

    if not category:
        raise HTTPException(status_code=404, detail="Category not found.")

    db.delete(category)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Cannot delete category because documents are associated with it."
        )

    return {"detail": "Category deleted successfully."}
