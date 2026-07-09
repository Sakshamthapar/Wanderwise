from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict
from app.schemas.destination import DestinationBrief


class WishlistCreate(BaseModel):
    destination_id: int = Field(..., ge=1)


class WishlistCheckOut(BaseModel):
    is_saved: bool


class WishlistOut(BaseModel):
    id: int
    user_id: int
    destination_id: int
    created_at: datetime
    destination: DestinationBrief

    model_config = ConfigDict(from_attributes=True)
