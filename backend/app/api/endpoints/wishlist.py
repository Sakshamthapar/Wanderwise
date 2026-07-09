from typing import List, Any
from fastapi import APIRouter, Depends, HTTPException, status, Response
from sqlalchemy.orm import Session, joinedload

from app.database.session import get_db
from app.models.user import User
from app.models.destination import Destination
from app.models.wishlist import Wishlist
from app.schemas.wishlist import WishlistCreate, WishlistOut, WishlistCheckOut
from app.api.endpoints.auth import get_current_user

router = APIRouter()


@router.post("/add", response_model=WishlistOut, status_code=status.HTTP_201_CREATED)
def add_to_wishlist(
    payload: WishlistCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Adds a target destination to the authenticated user's wishlist."""
    # Verify target destination exists
    destination = db.query(Destination).filter(Destination.id == payload.destination_id).first()
    if not destination:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination profile not found in catalog."
        )

    # Check duplicate save constraints
    existing = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id,
        Wishlist.destination_id == payload.destination_id
    ).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This destination is already saved in your wishlist."
        )

    wishlist_item = Wishlist(
        user_id=current_user.id,
        destination_id=payload.destination_id
    )
    db.add(wishlist_item)
    db.commit()
    db.refresh(wishlist_item)

    # Eagerly load relationships for schema verification
    wishlist_item = db.query(Wishlist).options(joinedload(Wishlist.destination)).filter(
        Wishlist.id == wishlist_item.id
    ).first()

    return wishlist_item


@router.delete("/remove/{destination_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_from_wishlist(
    destination_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes a destination wishlist save after asserting ownership."""
    wishlist_item = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id,
        Wishlist.destination_id == destination_id
    ).first()
    
    if not wishlist_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Wishlist entry not found."
        )

    db.delete(wishlist_item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.get("", response_model=List[WishlistOut])
def read_wishlist(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Lists all saved destinations on the authenticated user's wishlist."""
    return db.query(Wishlist).options(joinedload(Wishlist.destination)).filter(
        Wishlist.user_id == current_user.id
    ).order_by(Wishlist.created_at.desc()).all()


@router.get("/check/{destination_id}", response_model=WishlistCheckOut)
def check_wishlist(
    destination_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Checks whether a target destination has been wishlisted by the traveler."""
    exists = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id,
        Wishlist.destination_id == destination_id
    ).first() is not None
    return {"is_saved": exists}
