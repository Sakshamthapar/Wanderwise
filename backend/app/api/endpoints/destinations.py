from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.destination import (
    DestinationBrief,
    DestinationOut,
    ReviewSummary,
    DestinationBudgetEstimator
)
from app.services.destination_service import DestinationService

router = APIRouter()


@router.get("/search", response_model=List[str])
def search_autocomplete(
    q: str = Query("", description="Autocomplete query string"),
    db: Session = Depends(get_db)
):
    """Exposes destination search autocomplete suggestion terms names."""
    # Ensure database is seeded on search inquiries
    DestinationService.seed_initial_data(db)
    return DestinationService.search_suggestions(db, q)


@router.get("/explore", response_model=List[DestinationBrief])
def explore_destinations(
    budget: Optional[str] = Query(None, description="Filter by budget range tier"),
    style: Optional[str] = Query(None, description="Filter by travel style preference"),
    category: Optional[str] = Query(None, description="Filter by category"),
    sort_by: Optional[str] = Query(None, description="Sorting parameter order"),
    db: Session = Depends(get_db)
):
    """Retrieves list of destination card briefs matching filter criteria."""
    DestinationService.seed_initial_data(db)
    return DestinationService.explore_destinations(db, budget, style, category, sort_by)


@router.get("/{id}", response_model=DestinationOut)
def read_destination(id: int, db: Session = Depends(get_db)):
    """Retrieves full profile details for a specific travel destination."""
    DestinationService.seed_initial_data(db)
    dest = DestinationService.get_destination_details(db, id)
    if not dest:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination profile not found in database catalog."
        )
    return dest


@router.get("/{id}/reviews-summary", response_model=ReviewSummary)
def read_destination_reviews_summary(id: int, db: Session = Depends(get_db)):
    """Computes AI summarized review logs for travelers (Pros, Cons, sentiment metrics)."""
    # Prepared structured response mapping
    # Can be linked to database columns or NLP summary modules in future updates
    return {
        "pros": [
            "Breathtaking sunset vistas and coastal cliff temple views.",
            "Rich native culinary heritage and friendly cultural hospitality.",
            "Affordable budget options and widely available transport."
        ],
        "cons": [
            "Dense traffic congestion around core towns during weekends.",
            "Monsoon precipitation showers during winter seasons."
        ],
        "sentiment": "92% Positive Traveler Feedback",
        "complaints": [
            "Excessive tourist density at key temple locations.",
            "Higher pricing at seaside commercial resorts."
        ]
    }


@router.get("/{id}/budget-estimator", response_model=DestinationBudgetEstimator)
def read_destination_budget_estimator(id: int, db: Session = Depends(get_db)):
    """Exposes structured travel budget matrices for custom planning tiers."""
    return {
        "budget": {
            "accommodation": "₹1,500/night (Hostels)",
            "food": "₹600/day (Local Warungs)",
            "transport": "₹400/day (Scooter hire)",
            "activities": "₹300/day (Public temples)",
            "shopping": "₹500 (Local crafts)",
            "total": "₹3,300/day"
        },
        "standard": {
            "accommodation": "₹4,500/night (Boutique hotels)",
            "food": "₹1,800/day (Cafes & Sit-downs)",
            "transport": "₹1,200/day (Private cabs)",
            "activities": "₹1,000/day (Guided tours)",
            "shopping": "₹2,000 (Art markets)",
            "total": "₹10,500/day"
        },
        "luxury": {
            "accommodation": "₹20,000/night (Private villas)",
            "food": "₹6,000/day (Fine dining)",
            "transport": "₹4,000/day (Chauffeur hire)",
            "activities": "₹5,000/day (Helicopter/Yachts)",
            "shopping": "₹10,000 (Designer boutiques)",
            "total": "₹45,000/day"
        }
    }


@router.get("/{id}/suggested-itinerary")
def read_destination_suggested_itinerary(id: int, db: Session = Depends(get_db)):
    """Generates a suggested 3-day preview itinerary for the destination details page."""
    from datetime import date
    from app.models.trip import Trip, TripPreference
    from app.services.itinerary_service import ItineraryService
    
    temp_trip = Trip(
        destination_id=id,
        duration=3,
        trip_name="Suggested Preview",
        destination_name="Suggested Preview",
        country="India",
        start_date=date.today(),
        end_date=date.today(),
        travel_type="Solo",
        budget=15000.0
    )
    temp_trip.preferences = TripPreference(
        food=True, adventure=True, history=True, nature=True, shopping=True
    )
    
    items = ItineraryService.generate_itinerary(db, temp_trip)
    return [
        {
            "day_number": item.day_number,
            "time_slot": item.time_slot,
            "activity": item.activity,
            "location": item.location,
            "duration": item.duration,
            "notes": item.notes
        }
        for item in items
    ]
