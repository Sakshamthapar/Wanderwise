from typing import List, Optional
from pydantic import BaseModel, ConfigDict


class AttractionOut(BaseModel):
    id: int
    name: str
    rating: float
    entry_fee: str
    timings: str
    duration: str
    image_url: str
    description: Optional[str] = None
    category: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    popularity_score: Optional[float] = None

    model_config = ConfigDict(from_attributes=True)


class HotelOut(BaseModel):
    id: int
    destination_id: int
    name: str
    category: str
    rating: float
    price_per_night: float
    address: str
    description: str
    image_url: str
    amenities: str

    model_config = ConfigDict(from_attributes=True)


class FoodGuideOut(BaseModel):
    id: int
    name: str
    is_veg: str
    must_try: str
    restaurants: str
    image_url: str

    model_config = ConfigDict(from_attributes=True)


class CultureRuleOut(BaseModel):
    id: int
    festivals: str
    traditions: str
    language: str
    currency: str
    etiquette: str
    dress_code: str

    model_config = ConfigDict(from_attributes=True)


class HiddenGemOut(BaseModel):
    id: int
    title: str
    description: str
    category: str
    image_url: str

    model_config = ConfigDict(from_attributes=True)


class DestinationBrief(BaseModel):
    id: int
    title: str
    country: str
    location: str
    rating: float
    ai_score: int
    budget_range: str
    weather_temp: str
    best_season: str
    description: str
    image_url: str

    model_config = ConfigDict(from_attributes=True)


class DestinationOut(DestinationBrief):
    attractions: List[AttractionOut] = []
    hotels: List[HotelOut] = []
    food_guides: List[FoodGuideOut] = []
    culture_rules: List[CultureRuleOut] = []
    hidden_gems: List[HiddenGemOut] = []

    model_config = ConfigDict(from_attributes=True)


# Schema representing AI summarized pros/cons reviews structure
class ReviewSummary(BaseModel):
    pros: List[str]
    cons: List[str]
    sentiment: str
    complaints: List[str]


# Schema representing budget estimator values
class BudgetCategoryDetails(BaseModel):
    accommodation: str
    food: str
    transport: str
    activities: str
    shopping: str
    total: str


class DestinationBudgetEstimator(BaseModel):
    budget: BudgetCategoryDetails
    standard: BudgetCategoryDetails
    luxury: BudgetCategoryDetails
