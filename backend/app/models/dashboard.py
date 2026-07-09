from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.models.base import Base


class TravelDNA(Base):
    __tablename__ = "travel_dnas"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)
    
    # User preference check toggles
    adventure = Column(Boolean, default=True)
    luxury = Column(Boolean, default=False)
    food = Column(Boolean, default=True)
    nature = Column(Boolean, default=True)
    history = Column(Boolean, default=False)
    nightlife = Column(Boolean, default=False)
    shopping = Column(Boolean, default=False)
    photography = Column(Boolean, default=True)
    
    budget_pref = Column(String(50), default="Standard")
    pace_pref = Column(String(50), default="Balanced")
    climate_pref = Column(String(50), default="Tropical")


class UserTrip(Base):
    __tablename__ = "user_trips"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    destination = Column(String(100), nullable=False)
    start_date = Column(String(50), nullable=False)
    end_date = Column(String(50), nullable=True)
    num_days = Column(Integer, default=1)
    flexible_dates = Column(Boolean, default=False)
    travel_group = Column(String(50), default="Solo")
    interests = Column(String(255), default="")
    currency = Column(String(10), default="INR")
    is_archived = Column(Boolean, default=False)
    
    countdown_days = Column(Integer, default=30)
    weather = Column(String(50), nullable=False)
    budget = Column(String(50), nullable=False)
    status = Column(String(50), default="Planned")
    progress = Column(Integer, default=0)  # progress %


class TravelNotification(Base):
    __tablename__ = "travel_notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    title = Column(String(100), nullable=False)
    message = Column(String(255), nullable=False)
    category = Column(String(50), default="Reminder")
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=func.now())
