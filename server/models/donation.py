from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean
from database import Base

class Donation(Base):
    __tablename__ = "donations"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    quantity = Column(Integer)
    expiration_time = Column(DateTime)
    location = Column(String)
    donor_id = Column(Integer, ForeignKey("users.id"))

    claimed = Column(Boolean, default=False)
    claimed_by = Column(Integer, nullable=True)