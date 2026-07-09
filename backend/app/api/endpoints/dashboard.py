from typing import List, Any
from datetime import date
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import func

from app.database.session import get_db
from app.models.user import User
from app.models.dashboard import TravelDNA, TravelNotification
from app.models.trip import Trip
from app.schemas.dashboard import (
    TravelDNAOut,
    TravelDNAUpdate,
    TravelNotificationOut,
    DashboardStats
)
from app.schemas.planner import TripOut
from app.api.endpoints.auth import get_current_user
from app.api.endpoints.planner import map_trip_to_out

router = APIRouter()


def init_user_dashboard_records(db: Session, user_id: int):
    """Ensures TravelDNA exists for the traveler profile without seeding fake trips."""
    # Ensure TravelDNA
    dna = db.query(TravelDNA).filter(TravelDNA.user_id == user_id).first()
    if not dna:
        try:
            dna = TravelDNA(user_id=user_id)
            db.add(dna)
            db.commit()
        except IntegrityError:
            db.rollback()
            dna = db.query(TravelDNA).filter(TravelDNA.user_id == user_id).first()


@router.get("/stats", response_model=DashboardStats)
def read_dashboard_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Computes dynamic overview travel statistics totals for the traveler profile directly from database."""
    init_user_dashboard_records(db, current_user.id)

    # 1. Trips Planned (Trips with active statuses)
    trips_planned = db.query(Trip).filter(
        Trip.user_id == current_user.id,
        Trip.status.in_(["Planned", "Upcoming", "Ongoing"])
    ).count()

    # 2. Countries Explored (Distinct countries planned/visited)
    countries_explored = db.query(func.distinct(Trip.country)).filter(
        Trip.user_id == current_user.id
    ).count()

    # 3. Saved Places (Count of wishlisted items directly from DB)
    from app.models.wishlist import Wishlist
    saved_places = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id
    ).count()

    # 4. AI Itineraries (Total count of saved trips)
    ai_itineraries = db.query(Trip).filter(Trip.user_id == current_user.id).count()

    # 5. Travel Days (Sum of durations of non-cancelled trips)
    travel_days = db.query(func.sum(Trip.duration)).filter(
        Trip.user_id == current_user.id,
        Trip.status != "Cancelled"
    ).scalar() or 0

    # 6. Budget Overview / Saved (Sum of budgets for all trips, formatted in the currency of the most recent trip)
    total_budget = db.query(func.sum(Trip.budget)).filter(
        Trip.user_id == current_user.id
    ).scalar() or 0

    recent_trip = db.query(Trip).filter(
        Trip.user_id == current_user.id
    ).order_by(Trip.created_at.desc()).first()

    curr_symbol = "₹"
    if recent_trip:
        if recent_trip.currency == "USD":
            curr_symbol = "$"
        elif recent_trip.currency == "EUR":
            curr_symbol = "€"
        elif recent_trip.currency == "GBP":
            curr_symbol = "£"
        elif recent_trip.currency == "JPY":
            curr_symbol = "¥"

    budget_saved_str = f"{curr_symbol}{total_budget:,.0f}"

    return {
        "trips_planned": trips_planned,
        "countries_explored": countries_explored,
        "saved_places": saved_places,
        "ai_itineraries": ai_itineraries,
        "travel_days": travel_days,
        "budget_saved": budget_saved_str
    }


@router.get("/trips", response_model=List[TripOut])
def read_user_trips(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Queries user trips catalogs list records from databases using the new Trip model."""
    init_user_dashboard_records(db, current_user.id)
    trips = db.query(Trip).filter(Trip.user_id == current_user.id).all()
    return [map_trip_to_out(t) for t in trips]


@router.get("/dna", response_model=TravelDNAOut)
def read_travel_dna(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Retrieves current user's Travel DNA preference toggles settings."""
    init_user_dashboard_records(db, current_user.id)
    dna = db.query(TravelDNA).filter(TravelDNA.user_id == current_user.id).first()
    if not dna:
        raise HTTPException(status_code=404, detail="Travel DNA records missing.")
    return dna


@router.put("/dna", response_model=TravelDNAOut)
def update_travel_dna(
    payload: TravelDNAUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Modifies and saves user's Travel DNA preference toggles."""
    init_user_dashboard_records(db, current_user.id)
    dna = db.query(TravelDNA).filter(TravelDNA.user_id == current_user.id).first()
    if not dna:
        raise HTTPException(status_code=404, detail="Travel DNA records missing.")

    # Apply updates dynamically
    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(dna, field, value)

    db.add(dna)
    db.commit()
    db.refresh(dna)
    return dna


@router.get("/notifications", response_model=List[TravelNotificationOut])
def read_notifications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Queries notification alerts logs lists."""
    init_user_dashboard_records(db, current_user.id)
    return db.query(TravelNotification).filter(
        TravelNotification.user_id == current_user.id
    ).order_by(TravelNotification.id.desc()).all()
