from typing import Optional
from pydantic import BaseModel, ConfigDict


class TravelDNAOut(BaseModel):
    id: int
    user_id: int
    adventure: bool
    luxury: bool
    food: bool
    nature: bool
    history: bool
    nightlife: bool
    shopping: bool
    photography: bool
    budget_pref: str
    pace_pref: str
    climate_pref: str

    model_config = ConfigDict(from_attributes=True)


class TravelDNAUpdate(BaseModel):
    adventure: Optional[bool] = None
    luxury: Optional[bool] = None
    food: Optional[bool] = None
    nature: Optional[bool] = None
    history: Optional[bool] = None
    nightlife: Optional[bool] = None
    shopping: Optional[bool] = None
    photography: Optional[bool] = None
    budget_pref: Optional[str] = None
    pace_pref: Optional[str] = None
    climate_pref: Optional[str] = None


class UserTripOut(BaseModel):
    id: int
    user_id: int
    destination: str
    start_date: str
    countdown_days: int
    weather: str
    budget: str
    status: str
    progress: int

    model_config = ConfigDict(from_attributes=True)


class TravelNotificationOut(BaseModel):
    id: int
    user_id: int
    title: str
    message: str
    category: str
    is_read: bool

    model_config = ConfigDict(from_attributes=True)


class DashboardStats(BaseModel):
    trips_planned: int
    countries_explored: int
    saved_places: int
    ai_itineraries: int
    travel_days: int
    budget_saved: str
