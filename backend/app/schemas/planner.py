from datetime import date
from typing import Optional, List, Any
from pydantic import BaseModel, ConfigDict, Field
from app.schemas.destination import HotelOut, AttractionOut


class TripPreferenceBase(BaseModel):
    interests: Optional[str] = None
    food: bool = False
    adventure: bool = False
    history: bool = False
    nature: bool = False
    photography: bool = False
    shopping: bool = False
    nightlife: bool = False
    luxury: bool = False
    wildlife: bool = False
    beaches: bool = False
    mountains: bool = False
    road_trip: bool = False
    hidden_gems: bool = False


class TripPreferenceCreate(TripPreferenceBase):
    pass


class TripPreferenceOut(TripPreferenceBase):
    trip_id: int

    model_config = ConfigDict(from_attributes=True)


class TripMemberBase(BaseModel):
    member_name: str = Field(..., min_length=1)
    member_type: Optional[str] = None
    adult: bool = True
    child: bool = False


class TripMemberCreate(TripMemberBase):
    pass


class TripMemberOut(TripMemberBase):
    id: int
    trip_id: int

    model_config = ConfigDict(from_attributes=True)


class TripCreate(BaseModel):
    trip_name: str = Field(..., min_length=1)
    destination_name: str = Field(..., min_length=1)
    country: str = Field(..., min_length=1)
    start_date: date
    end_date: date
    travel_type: str = Field(..., min_length=1)
    budget: float = Field(..., ge=0)
    currency: str = Field(default="USD")
    status: str = Field(default="Planned")
    destination_id: Optional[int] = None
    preferences: Optional[TripPreferenceCreate] = None
    members: Optional[List[TripMemberCreate]] = []


class TripUpdate(BaseModel):
    trip_name: Optional[str] = None
    destination_name: Optional[str] = None
    country: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    travel_type: Optional[str] = None
    budget: Optional[float] = None
    currency: Optional[str] = None
    status: Optional[str] = None
    destination_id: Optional[int] = None
    preferences: Optional[TripPreferenceCreate] = None
    members: Optional[List[TripMemberCreate]] = None


class TripStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(Draft|Planned|Upcoming|Ongoing|Completed|Cancelled|Archived)$")


class ItineraryItemCreate(BaseModel):
    day_number: int
    time_slot: str
    activity: str
    location: Optional[str] = None
    duration: Optional[str] = None
    notes: Optional[str] = None


class ItineraryItemUpdate(BaseModel):
    day_number: Optional[int] = None
    time_slot: Optional[str] = None
    activity: Optional[str] = None
    location: Optional[str] = None
    duration: Optional[str] = None
    notes: Optional[str] = None


class ItineraryItemOut(BaseModel):
    id: int
    trip_id: int
    day_number: int
    time_slot: str
    activity: str
    location: Optional[str] = None
    duration: Optional[str] = None
    notes: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class TripOut(BaseModel):
    id: int
    user_id: int
    destination_id: Optional[int]
    trip_name: str
    destination_name: str
    country: str
    start_date: date
    end_date: date
    duration: int
    travel_type: str
    budget: float
    currency: str
    status: str
    created_at: Any
    updated_at: Any
    preferences: Optional[TripPreferenceOut] = None
    members: List[TripMemberOut] = []
    itinerary: List[ItineraryItemOut] = []
    hotel: Optional[HotelOut] = None
    attractions: List[AttractionOut] = []
    wishlist_suggestions: List[AttractionOut] = []
    
    # Computed UI fields (dynamic, not DB persisted)
    countdown_days: int = 30
    weather: str = "22°C Clear"

    model_config = ConfigDict(from_attributes=True)
