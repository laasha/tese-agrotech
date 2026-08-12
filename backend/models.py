from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text, JSON
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    xp = Column(Integer, default=0)
    subscription = Column(String, default="starter")
    created_at = Column(DateTime, default=datetime.utcnow)

    consultations = relationship("Consultation", back_populates="owner")

class Consultation(Base):
    __tablename__ = "consultations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    crop_data = Column(JSON)  # Stores the input data (crop type, symptoms, etc.)
    diagnosis_result = Column(Text)  # Stores the AI response
    image_url = Column(String, nullable=True) # Store path or URL to image
    feedback = Column(JSON, nullable=True) # Store structured feedback (rating, comment)
    timestamp = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="consultations")
