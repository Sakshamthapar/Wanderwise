from sqlalchemy import Column, Integer, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.models.base import Base


class Wishlist(Base):
    __tablename__ = "wishlists"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False, index=True)

    # Unique constraint to prevent duplicate wishlist saves for a single user-destination pair
    __table_args__ = (
        UniqueConstraint("user_id", "destination_id", name="uq_user_destination"),
    )

    # Relationships
    user = relationship("User")
    destination = relationship("Destination")
