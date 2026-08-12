from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
import os
import json
import time
from typing import List, Optional, Dict, Any
from datetime import datetime
try:
    import models
    import database
    from routers.auth import get_current_user, get_optional_current_user
    from services import image_service, gemini_service
except ImportError:
    from .. import models, database
    from .auth import get_current_user, get_optional_current_user
    from ..services import image_service, gemini_service

router = APIRouter()

# Simple in-memory rate limiting (e.g. 10 requests per minute per IP)
RATE_LIMIT_DURATION = 60  # seconds
RATE_LIMIT_REQUESTS = 10
client_requests = {}

async def check_rate_limit(request: Request):
    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    if client_ip not in client_requests:
        client_requests[client_ip] = []
    
    # Filter out requests older than the duration window
    client_requests[client_ip] = [t for t in client_requests[client_ip] if now - t < RATE_LIMIT_DURATION]
    
    if len(client_requests[client_ip]) >= RATE_LIMIT_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail="ძალიან ბევრი მოთხოვნა. გთხოვთ სცადოთ მოგვიანებით."
        )
    client_requests[client_ip].append(now)

class ConsultationRequest(BaseModel):
    crop: str
    location: str
    customProblem: Optional[str] = None
    imageFile: Optional[dict] = None
    symptomOnset: Optional[str] = None
    affectedArea: Optional[str] = None
    weatherData: Optional[dict] = None
    soilType: Optional[str] = None
    previousCrop: Optional[str] = None

@router.post("/advice", dependencies=[Depends(check_rate_limit)])
async def get_agronomy_advice(
    request: ConsultationRequest,
    current_user: Optional[models.User] = Depends(get_optional_current_user),
    db: Session = Depends(database.get_db)
):
    # Subscription Check if authenticated
    if current_user and current_user.subscription == "starter":
        consult_count = db.query(models.Consultation).filter(models.Consultation.user_id == current_user.id).count()
        if consult_count >= 3:
            raise HTTPException(
                status_code=403, 
                detail="უფასო ლიმიტი (3 კონსულტაცია) ამოიწურა. გთხოვთ, გადახვიდეთ Premium გეგმაზე ულიმიტო კონსულტაციებისთვის."
            )
        
    image_url = None
    if request.imageFile:
        image_url = image_service.save_image_from_base64(request.imageFile['base64'])
    
    weather_info = "ამინდის მონაცებები არ არის ხელმისაწვდომი."
    if request.weatherData:
        current = request.weatherData.get('current', {})
        forecast = request.weatherData.get('forecast', [])
        forecast_text = ", ".join([f"{f.get('date')}: {f.get('minTemp')}°C - {f.get('maxTemp')}°C" for f in forecast[:3]])
        weather_info = f"მიმდინარე: {current.get('temperature')}°C, {current.get('condition')}. პროგნოზი 3 დღე: {forecast_text}."

    prompt = f"""
    # სისტემა: თესე - ქართული აგრონომიული AI
    შენ ხარ "თესე" - საქართველოს ფერმერებისთვის შექმნილი AI აგრონომი.
    
    ## მომხმარებლის მონაცემები:
    - მცენარე: {request.crop}
    - ლოკაცია/გარემო: {request.location}
    - ამინდი და პროგნოზი: {weather_info}
    - მომხმარებლის აღწერა: {request.customProblem or 'არ არის'}
    - სიმპტომების გამოვლენის დრო: {request.symptomOnset or 'არ არის მითითებული'}
    - დაზიანების არეალი: {request.affectedArea or 'არ არის მითითებული'}
    - ნიადაგის ტიპი: {request.soilType or 'არ არის მითითებული'}
    - წინა მოსავალი: {request.previousCrop or 'არ არის მითითებული'}
    {'- ფოტო: მოწოდებულია.' if request.imageFile else '- ფოტო: არ არის მოწოდებული.'}
    
    ## ამოცანა:
    1.  **სიღრმისეული ანალიზი:** გააანალიზე სრული ინფორმაცია.
    2.  **რეგიონული სპეციფიკა:** მოარგე რჩევები ლოკაციას ({request.location}).
    3.  **პრაქტიკული სამოქმედო გეგმა:** შესთავაზე როგორც **[ორგანული]**, ასევე **[ქიმიური]** გადაწყვეტა.
    4.  **JSON სქემის შევსება:** დააბრუნე ვალიდური JSON.
    
    Response Schema:
    {{
        "user_inputs": {{ "location": "str", "crop": "str", "weather_summary": "str", "additional_notes": "str" }},
        "severity_score": "number",
        "short_description": "str",
        "confidence_score": "number",
        "probable_causes": [ {{ "cause": "str", "likelihood": "str", "solution_hint": "str", "reasoning": "str" }} ],
        "differential_diagnosis": [ {{ "cause": "str", "reasoning": "str" }} ],
        "actions": {{ "now": ["str"], "one_week": ["str"], "season": ["str"] }},
        "prevention_and_safety": {{ "prevention": ["str"], "safety": ["str"] }},
        "economic_impact": "str",
        "disclaimer": "str"
    }}
    """

    model = gemini_service.get_gemini_model()
    advice = gemini_service.generate_advice(model, prompt, request.imageFile)
    
    # Save to DB if user is authenticated
    if current_user:
        consultation = models.Consultation(
            user_id=current_user.id,
            crop_data=request.dict(exclude={'imageFile'}),
            diagnosis_result=json.dumps(advice),
            image_url=image_url
        )
        db.add(consultation)
        current_user.xp += 10
        db.commit()
        db.refresh(consultation)
        advice["id"] = str(consultation.id)
    else:
        advice["id"] = f"guest-{int(time.time()*1000)}"

    return advice

class ChatRequest(BaseModel):
    history: List[dict]
    original_advice: dict

@router.post("/chat", dependencies=[Depends(check_rate_limit)])
async def continue_agronomy_chat(
    request: ChatRequest,
    current_user: Optional[models.User] = Depends(get_optional_current_user)
):
    history_context = json.dumps(request.history, ensure_ascii=False)
    original_advice_context = json.dumps(request.original_advice, ensure_ascii=False)
    
    prompt = f"""
    # სისტემა: თესე - ქართული აგრონომიული AI
    შენ ხარ "თესე" - საქართველოს ფერმერებისთვის შექმნილი AI აგრონომი.
    
    ## ორიგინალი დიაგნოზი და რეკომენდაციები:
    {original_advice_context}
    
    ## ჩატის ისტორია:
    {history_context}
    
    ## ამოცანა:
    უპასუხე მომხმარებლის ბოლო შეკითხვას ჩატის ისტორიიდან ქართულ ენაზე. იყავი პროფესიონალი, ზუსტი და მეგობრული.
    პასუხი დააბრუნე შემდეგ JSON ფორმატში:
    {{
        "role": "model",
        "parts": [
            {{ "text": "შენი პასუხი აქ..." }}
        ]
    }}
    """
    model = gemini_service.get_gemini_model()
    response_data = gemini_service.generate_advice(model, prompt)
    response_data["timestamp"] = datetime.utcnow().isoformat() + "Z"
    return response_data

class PhotoAnalysisRequest(BaseModel):
    imageFile: dict

@router.post("/photo-analysis", dependencies=[Depends(check_rate_limit)])
async def analyze_photo(
    request: PhotoAnalysisRequest,
    current_user: models.User = Depends(get_current_user)
):
    prompt = """
    გააანალიზე ეს სურათი. დაადგინე რა მცენარეა გამოსახული და რა სიმპტომები აღენიშნება.
    პასუხი დააბრუნე შემდეგ JSON ფორმატში:
    {
        "suggested_crop": "მცენარის დასახელება ქართულად",
        "observed_symptoms": ["სიმპტომი 1", "სიმპტომი 2"]
    }
    """
    model = gemini_service.get_gemini_model()
    return gemini_service.generate_advice(model, prompt, request.imageFile)

class RegionRequest(BaseModel):
    latitude: float
    longitude: float

@router.post("/region", dependencies=[Depends(check_rate_limit)])
async def get_region(
    request: RegionRequest,
    current_user: models.User = Depends(get_current_user)
):
    prompt = f"""
    განსაზღვრე საქართველოს რომელი რეგიონია კოორდინატებზე: Lat: {request.latitude}, Lon: {request.longitude}.
    დააბრუნე მხოლოდ რეგიონის სახელი ქართულად (მაგ: კახეთი, იმერეთი, შიდა ქართლი...).
    პასუხი დააბრუნე შემდეგ JSON ფორმატში:
    {{
        "region": "რეგიონის სახელი"
    }}
    """
    model = gemini_service.get_gemini_model()
    return gemini_service.generate_advice(model, prompt)

class AlertsRequest(BaseModel):
    crop: str
    forecast: List[dict]

@router.post("/alerts", dependencies=[Depends(check_rate_limit)])
async def get_proactive_alerts(
    request: AlertsRequest,
    current_user: Optional[models.User] = Depends(get_optional_current_user)
):
    forecast_context = json.dumps(request.forecast, ensure_ascii=False)
    prompt = f"""
    მცენარე: {request.crop}
    პროგნოზი: {forecast_context}
    
    ამ ამინდის პროგნოზის გათვალისწინებით, არის თუ არა რაიმე საფრთხე ამ მცენარისთვის (მაგალითად, ყინვა, ძლიერი წვიმა, გვალვა)?
    თუ საფრთხე არსებობს, დაწერე მოკლე გაფრთხილება ქართულად. თუ არ არსებობს, დააბრუნე null.
    პასუხი დააბრუნე შემდეგ JSON ფორმატში:
    {{
        "alert": "მოკლე გაფრთხილება ქართულად ან null"
    }}
    """
    model = gemini_service.get_gemini_model()
    return gemini_service.generate_advice(model, prompt)

class LiveAnalysisRequest(BaseModel):
    imageFile: dict

@router.post("/live-analysis", dependencies=[Depends(check_rate_limit)])
async def get_live_analysis(
    request: LiveAnalysisRequest,
    current_user: Optional[models.User] = Depends(get_optional_current_user)
):
    prompt = """
    გააანალიზე ეს სურათი რეალურ დროში დაზიანებული ზონების იდენტიფიცირებისთვის.
    დააბრუნე დაზიანებული არეალების bounding boxes (კოორდინატების მასივი [y_min, x_min, y_max, x_max] სადაც კოორდინატებია 0-დან 1000-მდე).
    პასუხი დააბრუნე შემდეგ JSON ფორმატში:
    {
        "findings": [
            {
                "label": "დაავადება ან პრობლემა ქართულად",
                "description": "მოკლე აღწერა",
                "boundingBox": [y_min, x_min, y_max, x_max]
            }
        ]
    }
    """
    model = gemini_service.get_gemini_model()
    return gemini_service.generate_advice(model, prompt, request.imageFile)

class CalendarRequest(BaseModel):
    lastConsultation: dict
    weather: Optional[dict] = None

@router.post("/calendar", dependencies=[Depends(check_rate_limit)])
async def generate_calendar(
    request: CalendarRequest,
    current_user: Optional[models.User] = Depends(get_optional_current_user)
):
    consultation_context = json.dumps(request.lastConsultation, ensure_ascii=False)
    weather_context = json.dumps(request.weather, ensure_ascii=False) if request.weather else "მიუწვდომელია"
    
    prompt = f"""
    ბოლო კონსულტაციის მონაცემები: {consultation_context}
    ამინდი: {weather_context}
    
    შეადგინე 7-დღიანი პერსონალიზებული აგრონომიული კალენდარი ფერმერისთვის.
    პასუხი დააბრუნე შემდეგ JSON ფორმატში (დაბრუნდეს ყველა დღისთვის 0-დან 6-მდე):
    [
        {{
            "day_offset": 0,
            "tasks": [
                {{
                    "description": "დავალების აღწერა ქართულად",
                    "type": "care" 
                }}
            ]
        }}
    ]
    (type შეიძლება იყოს: "care", "prevention", "info")
    """
    model = gemini_service.get_gemini_model()
    return gemini_service.generate_advice(model, prompt)
