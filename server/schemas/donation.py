from pydantic import BaseModel
from datetime import datetime

class DonationCreate(BaseModel):
    title: str
    quantity: int
    expiration_time: datetime
    location: str
    donor_id: int


class ClaimDonation(BaseModel):
    claimed_by: int


class DonationResponse(BaseModel):
    id: int
    title: str
    quantity: int
    expiration_time: datetime
    location: str
    donor_id: int
    claimed_by: int | None = None

    class Config:
        from_attributes = True

