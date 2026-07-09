from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, Date, Text
from sqlalchemy.orm import relationship
from app.models.base import Base


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=True)
    trip_name = Column(String(100), nullable=False)
    destination_name = Column(String(100), nullable=False)
    country = Column(String(100), nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    duration = Column(Integer, nullable=False)
    travel_type = Column(String(50), nullable=False)  # Solo, Couple, Family, Friends, Business
    budget = Column(Float, nullable=False)
    currency = Column(String(10), default="USD")
    status = Column(String(50), default="Planned")  # Draft, Planned, Upcoming, Ongoing, Completed, Cancelled
    hotel_id = Column(Integer, ForeignKey("hotels.id"), nullable=True)

    # Relationships
    user = relationship("User")
    destination = relationship("Destination")
    hotel = relationship("Hotel")
    preferences = relationship("TripPreference", back_populates="trip", uselist=False, cascade="all, delete-orphan")
    members = relationship("TripMember", back_populates="trip", cascade="all, delete-orphan")
    itinerary = relationship("ItineraryItem", back_populates="trip", cascade="all, delete-orphan", order_by="ItineraryItem.day_number, ItineraryItem.id")


class ItineraryItem(Base):
    __tablename__ = "itinerary_items"

    id = Column(Integer, primary_key=True, index=True)
    trip_id = Column(Integer, ForeignKey("trips.id"), nullable=False)
    day_number = Column(Integer, nullable=False)
    time_slot = Column(String(50), nullable=False)  # Morning, Afternoon, Evening, Night
    activity = Column(String(150), nullable=False)
    location = Column(String(150), nullable=True)
    duration = Column(String(50), nullable=True)
    notes = Column(Text, nullable=True)

    trip = relationship("Trip", back_populates="itinerary")


class TripPreference(Base):
    __tablename__ = "trip_preferences"

    trip_id = Column(Integer, ForeignKey("trips.id"), primary_key=True)
    interests = Column(String(255), nullable=True)
    food = Column(Boolean, default=False)
    adventure = Column(Boolean, default=False)
    history = Column(Boolean, default=False)
    nature = Column(Boolean, default=False)
    photography = Column(Boolean, default=False)
    shopping = Column(Boolean, default=False)
    nightlife = Column(Boolean, default=False)
    luxury = Column(Boolean, default=False)
    wildlife = Column(Boolean, default=False)
    beaches = Column(Boolean, default=False)
    mountains = Column(Boolean, default=False)
    road_trip = Column(Boolean, default=False)
    hidden_gems = Column(Boolean, default=False)

    trip = relationship("Trip", back_populates="preferences")


class TripMember(Base):
    __tablename__ = "trip_members"

    id = Column(Integer, primary_key=True, index=True)
    trip_id = Column(Integer, ForeignKey("trips.id"), nullable=False)
    member_name = Column(String(100), nullable=False)
    member_type = Column(String(50), nullable=True)
    adult = Column(Boolean, default=True)
    child = Column(Boolean, default=False)

    trip = relationship("Trip", back_populates="members")
