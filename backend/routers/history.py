from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
try:
    import models
    import database
    from routers.auth import get_current_user
except ImportError:
    from .. import models, database
    from .auth import get_current_user
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class ConsultationSchema(BaseModel):
    id: int
    crop_data: dict
    diagnosis_result: str
    timestamp: datetime
    image_url: str = None
    feedback: Optional[dict] = None

    class Config:
        from_attributes = True

class FeedbackSchema(BaseModel):
    rating: int
    tags: Optional[List[str]] = None
    comment: Optional[str] = None

@router.post("/{consultation_id}/feedback")
def submit_feedback(
    consultation_id: int,
    feedback_data: FeedbackSchema,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(database.get_db)
):
    consultation = db.query(models.Consultation).filter(
        models.Consultation.id == consultation_id,
        models.Consultation.user_id == current_user.id
    ).first()
    
    if not consultation:
        raise HTTPException(status_code=404, detail="Consultation not found")
        
    consultation.feedback = feedback_data.dict()
    db.commit()
    return {"message": "Feedback submitted successfully"}

@router.get("/", response_model=List[ConsultationSchema])
def get_history(
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(database.get_db)
):
    consultations = db.query(models.Consultation).filter(
        models.Consultation.user_id == current_user.id
    ).order_by(models.Consultation.timestamp.desc()).offset(skip).limit(limit).all()
    return consultations

@router.delete("/{consultation_id}")
def delete_consultation(
    consultation_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(database.get_db)
):
    consultation = db.query(models.Consultation).filter(
        models.Consultation.id == consultation_id,
        models.Consultation.user_id == current_user.id
    ).first()
    
    if not consultation:
        raise HTTPException(status_code=404, detail="Consultation not found")
    
    db.delete(consultation)
    db.commit()
    return {"message": "Consultation deleted"}

