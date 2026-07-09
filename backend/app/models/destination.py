from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import Base


class Destination(Base):
    __tablename__ = "destinations"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False, unique=True, index=True)
    country = Column(String(50), nullable=False)
    location = Column(String(100), nullable=False)
    rating = Column(Float, default=4.5)
    ai_score = Column(Integer, default=90)
    budget_range = Column(String(50), nullable=False)
    weather_temp = Column(String(20), nullable=False)
    best_season = Column(String(50), nullable=False)
    description = Column(Text, nullable=False)
    image_url = Column(String(255), nullable=False)

    # Relationships
    attractions = relationship("Attraction", back_populates="destination", cascade="all, delete-orphan")
    hotels = relationship("Hotel", back_populates="destination", cascade="all, delete-orphan")
    food_guides = relationship("FoodGuide", back_populates="destination", cascade="all, delete-orphan")
    culture_rules = relationship("CultureRule", back_populates="destination", cascade="all, delete-orphan")
    hidden_gems = relationship("HiddenGem", back_populates="destination", cascade="all, delete-orphan")


class Hotel(Base):
    __tablename__ = "hotels"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    rating = Column(Float, default=4.5)
    price_per_night = Column(Float, nullable=False)
    address = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    image_url = Column(String(255), nullable=False)
    amenities = Column(Text, nullable=False)

    destination = relationship("Destination", back_populates="hotels")


class Attraction(Base):
    __tablename__ = "attractions"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    name = Column(String(100), nullable=False)
    rating = Column(Float, default=4.5)
    entry_fee = Column(String(50), nullable=False)
    timings = Column(String(50), nullable=False)
    duration = Column(String(50), nullable=False)
    image_url = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(100), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    popularity_score = Column(Float, nullable=True)

    destination = relationship("Destination", back_populates="attractions")


class FoodGuide(Base):
    __tablename__ = "food_guides"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    name = Column(String(100), nullable=False)
    is_veg = Column(String(20), default="Veg")
    must_try = Column(Text, nullable=False)
    restaurants = Column(Text, nullable=False)
    image_url = Column(String(255), nullable=False)

    destination = relationship("Destination", back_populates="food_guides")


class CultureRule(Base):
    __tablename__ = "culture_rules"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    festivals = Column(Text, nullable=False)
    traditions = Column(Text, nullable=False)
    language = Column(String(50), nullable=False)
    currency = Column(String(50), nullable=False)
    etiquette = Column(Text, nullable=False)
    dress_code = Column(Text, nullable=False)

    destination = relationship("Destination", back_populates="culture_rules")


class HiddenGem(Base):
    __tablename__ = "hidden_gems"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)  # Unknown Cafe, Secret Beach, etc.
    image_url = Column(String(255), nullable=False)

    destination = relationship("Destination", back_populates="hidden_gems")
