from typing import List, Any
from datetime import date
from fastapi import APIRouter, Depends, HTTPException, status, Response
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.user import User
from app.models.trip import Trip, TripPreference, TripMember, ItineraryItem
from app.schemas.planner import (
    TripCreate, TripUpdate, TripOut, TripStatusUpdate,
    ItineraryItemCreate, ItineraryItemUpdate, ItineraryItemOut
)
from app.api.endpoints.auth import get_current_user
from app.services.itinerary_service import ItineraryService
from app.services.destination_service import DestinationService

router = APIRouter()


def calculate_countdown(start_date: date) -> int:
    """Computes the difference in days between today and target trip start date."""
    today = date.today()
    return (start_date - today).days


def lookup_weather(destination: str) -> str:
    """Provides lookup weather descriptions for common destinations."""
    dest_lower = destination.lower()
    if "bali" in dest_lower:
        return "28°C Sunny"
    elif "santorini" in dest_lower:
        return "24°C Breezy"
    elif "kyoto" in dest_lower:
        return "14°C Crisp"
    return "22°C Clear"


def map_trip_to_out(trip: Trip) -> dict:
    """Maps the Trip SQLAlchemy model to the TripOut dictionary schema format."""
    countdown = calculate_countdown(trip.start_date)
    weather = lookup_weather(trip.destination_name)
    
    from app.models.destination import Attraction
    from sqlalchemy.orm import Session
    
    db = Session.object_session(trip)
    attractions = []
    wishlist_suggestions = []
    
    if trip.destination_id and db:
        attractions = db.query(Attraction).filter(Attraction.destination_id == trip.destination_id).all()
        itinerary_activities = {item.activity.lower() for item in (trip.itinerary or [])}
        wishlist_suggestions = [
            attr for attr in attractions
            if f"visit {attr.name.lower()}" not in itinerary_activities
            and f"explore {attr.name.lower()}" not in itinerary_activities
            and attr.name.lower() not in itinerary_activities
        ]

    return {
        "id": trip.id,
        "user_id": trip.user_id,
        "destination_id": trip.destination_id,
        "trip_name": trip.trip_name,
        "destination_name": trip.destination_name,
        "country": trip.country,
        "start_date": trip.start_date,
        "end_date": trip.end_date,
        "duration": trip.duration,
        "travel_type": trip.travel_type,
        "budget": trip.budget,
        "currency": trip.currency,
        "status": trip.status,
        "created_at": trip.created_at,
        "updated_at": trip.updated_at,
        "preferences": trip.preferences,
        "members": trip.members,
        "itinerary": trip.itinerary or [],
        "hotel": trip.hotel,
        "attractions": attractions,
        "wishlist_suggestions": wishlist_suggestions,
        "countdown_days": countdown,
        "weather": weather
    }


@router.post("/create", response_model=TripOut, status_code=status.HTTP_201_CREATED)
def create_trip_plan(
    payload: TripCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Creates a new traveler trip plan in the database including preferences and members."""
    # Ensure database is seeded
    DestinationService.seed_initial_data(db)

    # Date Validation
    if payload.end_date < payload.start_date:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Return date cannot be earlier than departure date."
        )

    # Budget Validation
    if payload.budget < 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Budget cannot be negative."
        )

    duration = (payload.end_date - payload.start_date).days + 1

    # Create Core Trip
    trip = Trip(
        user_id=current_user.id,
        destination_id=payload.destination_id,
        trip_name=payload.trip_name,
        destination_name=payload.destination_name,
        country=payload.country,
        start_date=payload.start_date,
        end_date=payload.end_date,
        duration=duration,
        travel_type=payload.travel_type,
        budget=payload.budget,
        currency=payload.currency,
        status=payload.status
    )
    db.add(trip)
    db.flush()

    # Find matching destination if destination_id is not provided
    if not trip.destination_id:
        dest = DestinationService.get_destination_by_title(db, trip.destination_name)
        if dest:
            trip.destination_id = dest.id

    # Create Preferences
    pref_data = payload.preferences.model_dump() if payload.preferences else {}
    pref = TripPreference(trip_id=trip.id, **pref_data)
    db.add(pref)

    # Create Members
    if payload.members:
        for m in payload.members:
            member = TripMember(
                trip_id=trip.id,
                member_name=m.member_name,
                member_type=m.member_type,
                adult=m.adult,
                child=m.child
            )
            db.add(member)

    # Generate Itinerary & Recommend Hotel
    if trip.destination_id:
        # Assign a recommended hotel
        rec_hotel = ItineraryService.recommend_hotel(db, trip.destination_id, trip.budget, trip.duration)
        if rec_hotel:
            trip.hotel_id = rec_hotel.id
            
        # Generate daily schedule
        itinerary_items = ItineraryService.generate_itinerary(db, trip)
        for item in itinerary_items:
            db.add(item)

    db.commit()
    db.refresh(trip)
    return map_trip_to_out(trip)


@router.get("/history", response_model=List[TripOut])
def read_trip_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Queries all planned and active trips for the traveler session."""
    trips = db.query(Trip).filter(
        Trip.user_id == current_user.id
    ).order_by(Trip.start_date.asc()).all()
    return [map_trip_to_out(t) for t in trips]


@router.get("/{id}", response_model=TripOut)
def read_trip(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Fetches details of a specific trip plan after asserting ownership."""
    trip = db.query(Trip).filter(
        Trip.id == id,
        Trip.user_id == current_user.id
    ).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
    return map_trip_to_out(trip)


@router.put("/{id}", response_model=TripOut)
def update_trip_plan(
    id: int,
    payload: TripUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Modifies an existing trip plan and its associated preferences and members after asserting ownership."""
    trip = db.query(Trip).filter(
        Trip.id == id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")

    update_data = payload.model_dump(exclude_unset=True)

    # Date Validation
    start_date = payload.start_date or trip.start_date
    end_date = payload.end_date or trip.end_date
    if end_date < start_date:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Return date cannot be earlier than departure date."
        )

    # Budget Validation
    if payload.budget is not None and payload.budget < 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Budget cannot be negative."
        )

    # Apply core fields
    for field, value in update_data.items():
        if field not in ["preferences", "members"]:
            setattr(trip, field, value)

    # Recompute duration
    trip.duration = (end_date - start_date).days + 1

    # Update Preferences
    if "preferences" in update_data and payload.preferences:
        pref = trip.preferences
        if not pref:
            pref = TripPreference(trip_id=trip.id)
            db.add(pref)
        pref_dump = payload.preferences.model_dump(exclude_unset=True)
        for k, v in pref_dump.items():
            setattr(pref, k, v)

    # Update Members
    if "members" in update_data and payload.members is not None:
        # Re-create members
        db.query(TripMember).filter(TripMember.trip_id == trip.id).delete()
        for m in payload.members:
            member = TripMember(
                trip_id=trip.id,
                member_name=m.member_name,
                member_type=m.member_type,
                adult=m.adult,
                child=m.child
            )
            db.add(member)

    db.commit()
    db.refresh(trip)
    return map_trip_to_out(trip)


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_trip_plan(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes a trip plan from the database after asserting ownership."""
    trip = db.query(Trip).filter(
        Trip.id == id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
        
    db.delete(trip)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.patch("/{id}/status", response_model=TripOut)
def patch_trip_status(
    id: int,
    payload: TripStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Updates only the status field of a trip after asserting ownership."""
    trip = db.query(Trip).filter(
        Trip.id == id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
        
    trip.status = payload.status
    db.commit()
    db.refresh(trip)
    return map_trip_to_out(trip)


@router.post("/{id}/duplicate", response_model=TripOut)
def duplicate_trip_plan(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Any:
    """Duplicates an existing trip schedule including preferences and members after asserting ownership."""
    trip = db.query(Trip).filter(
        Trip.id == id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
        
    duplicated = Trip(
        user_id=current_user.id,
        destination_id=trip.destination_id,
        trip_name=f"Copy of {trip.trip_name}",
        destination_name=trip.destination_name,
        country=trip.country,
        start_date=trip.start_date,
        end_date=trip.end_date,
        duration=trip.duration,
        travel_type=trip.travel_type,
        budget=trip.budget,
        currency=trip.currency,
        status="Draft"
    )
    db.add(duplicated)
    db.flush()

    # Duplicate Preferences
    if trip.preferences:
        pref_data = {
            c.name: getattr(trip.preferences, c.name)
            for c in TripPreference.__table__.columns
            if c.name != "trip_id"
        }
        duplicated_pref = TripPreference(trip_id=duplicated.id, **pref_data)
        db.add(duplicated_pref)

    # Duplicate Members
    for m in trip.members:
        duplicated_member = TripMember(
            trip_id=duplicated.id,
            member_name=m.member_name,
            member_type=m.member_type,
            adult=m.adult,
            child=m.child
        )
        db.add(duplicated_member)

    db.commit()
    db.refresh(duplicated)
    
    # Duplicate itinerary items as well
    for item in trip.itinerary:
        new_item = ItineraryItem(
            trip_id=duplicated.id,
            day_number=item.day_number,
            time_slot=item.time_slot,
            activity=item.activity,
            location=item.location,
            duration=item.duration,
            notes=item.notes
        )
        db.add(new_item)
    db.commit()
    db.refresh(duplicated)
    return map_trip_to_out(duplicated)


@router.post("/{trip_id}/itinerary", response_model=ItineraryItemOut, status_code=status.HTTP_201_CREATED)
def add_itinerary_item(
    trip_id: int,
    payload: ItineraryItemCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Adds a new activity item to the trip schedule."""
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
        
    item = ItineraryItem(trip_id=trip_id, **payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/itinerary/{item_id}", response_model=ItineraryItemOut)
def update_itinerary_item(
    item_id: int,
    payload: ItineraryItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Edits an existing activity item details."""
    item = db.query(ItineraryItem).join(Trip).filter(
        ItineraryItem.id == item_id,
        Trip.user_id == current_user.id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Itinerary item not found.")
        
    update_data = payload.model_dump(exclude_unset=True)
    for k, v in update_data.items():
        setattr(item, k, v)
        
    db.commit()
    db.refresh(item)
    return item


@router.delete("/itinerary/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_itinerary_item(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes a custom activity from the schedule."""
    item = db.query(ItineraryItem).join(Trip).filter(
        ItineraryItem.id == item_id,
        Trip.user_id == current_user.id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Itinerary item not found.")
        
    db.delete(item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.put("/{trip_id}/itinerary/reorder", response_model=List[ItineraryItemOut])
def reorder_itinerary_items(
    trip_id: int,
    payload: List[ItineraryItemOut],
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Updates day number and time slots for batch reordered activities."""
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found.")
        
    for p_item in payload:
        item = db.query(ItineraryItem).filter(
            ItineraryItem.id == p_item.id,
            ItineraryItem.trip_id == trip_id
        ).first()
        if item:
            item.day_number = p_item.day_number
            item.time_slot = p_item.time_slot
            
    db.commit()
    return db.query(ItineraryItem).filter(ItineraryItem.trip_id == trip_id).order_by(ItineraryItem.day_number, ItineraryItem.id).all()


@router.get("/prefill/{destination_id}")
def get_planner_prefill(destination_id: int, db: Session = Depends(get_db)):
    """Fetches details for prefilling a trip planner wizard."""
    from app.models.destination import Destination
    from app.services.destination_service import DestinationService
    
    dest = DestinationService.get_destination_details(db, destination_id)
    if not dest:
        raise HTTPException(status_code=404, detail="Destination not found.")
        
    return {
        "destination_id": dest.id,
        "destination_name": dest.title,
        "state": dest.location,
        "country": dest.country,
        "rating": dest.rating,
        "ai_score": dest.ai_score,
        "budget_range": dest.budget_range,
        "weather_temp": dest.weather_temp,
        "best_season": dest.best_season,
        "description": dest.description,
        "image_url": dest.image_url,
        "hotels": [
            {
                "id": h.id,
                "name": h.name,
                "category": h.category,
                "rating": h.rating,
                "price_per_night": h.price_per_night,
                "address": h.address,
                "description": h.description,
                "image_url": h.image_url,
                "amenities": h.amenities
            }
            for h in (dest.hotels or [])
        ],
        "attractions": [
            {
                "id": a.id,
                "name": a.name,
                "rating": a.rating,
                "entry_fee": a.entry_fee,
                "timings": a.timings,
                "duration": a.duration,
                "image_url": a.image_url,
                "description": a.description,
                "category": a.category,
                "latitude": a.latitude,
                "longitude": a.longitude,
                "popularity_score": a.popularity_score
            }
            for a in (dest.attractions or [])
        ]
    }
