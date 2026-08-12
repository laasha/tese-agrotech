from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
import os
import time
import uuid
import logging
from typing import Optional

try:
    import models
    import database
    from routers.auth import get_current_user
except ImportError:
    from .. import models, database
    from .auth import get_current_user

router = APIRouter()
logger = logging.getLogger(__name__)

# Flitt Merchant Configuration (Read from Env or Fallback for dev)
FLITT_MERCHANT_ID = os.getenv("FLITT_MERCHANT_ID", "tese_merchant_demo")
FLITT_SECRET_KEY = os.getenv("FLITT_SECRET_KEY", "tese_flitt_secret_key_demo")
FLITT_API_URL = os.getenv("FLITT_API_URL", "https://api.flitt.ge/v1/checkout")

# Pricing Plan Map (GEL)
PLAN_PRICES = {
    "payg_test": {"name": "ლაითი (10 კონსულტაცია)", "price": 3.0, "subscription": "light", "xp_bonus": 50},
    "seasonal_test": {"name": "პრო (შეუზღუდავი)", "price": 9.0, "subscription": "pro", "xp_bonus": 150},
    "expert_test": {"name": "ექსპერტი (შეუზღუდავი + ანალიტიკა)", "price": 19.0, "subscription": "expert", "xp_bonus": 300},
}

class CheckoutRequest(BaseModel):
    plan_id: str

@router.post("/checkout")
async def create_flitt_checkout(
    req: CheckoutRequest,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(database.get_db)
):
    plan = PLAN_PRICES.get(req.plan_id)
    if not plan:
        raise HTTPException(status_code=400, detail="არასწორი ტარიფი")

    order_id = f"TESE-{uuid.uuid4().hex[:8].upper()}"
    
    # In production, this makes HTTP POST to Flitt API (api.flitt.ge) with HMAC signature
    checkout_payload = {
        "merchant_id": FLITT_MERCHANT_ID,
        "order_id": order_id,
        "amount": plan["price"],
        "currency": "GEL",
        "description": f"თესე AI - {plan['name']}",
        "user_email": current_user.email or f"{current_user.username}@tese.ge",
        "redirect_url": f"https://www.tese.ge/?payment=success&order_id={order_id}",
        "callback_url": f"https://www.tese.ge/api/payment/callback"
    }
    
    logger.info(f"Initiated Flitt payment for user {current_user.username}, plan: {req.plan_id}, order: {order_id}")

    return {
        "order_id": order_id,
        "amount": plan["price"],
        "currency": "GEL",
        "plan_name": plan["name"],
        "target_subscription": plan["subscription"],
        "checkout_url": f"https://flitt.ge/pay/{order_id}?merchant={FLITT_MERCHANT_ID}",
        "simulated": True
    }

class CallbackRequest(BaseModel):
    order_id: str
    status: str
    plan_id: str

@router.post("/confirm")
async def confirm_flitt_payment(
    req: CallbackRequest,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(database.get_db)
):
    plan = PLAN_PRICES.get(req.plan_id)
    if not plan:
        raise HTTPException(status_code=400, detail="არასწორი ტარიფი")

    # Upgrade User Subscription & Award XP
    current_user.subscription = plan["subscription"]
    current_user.xp += plan["xp_bonus"]
    db.commit()
    db.refresh(current_user)

    logger.info(f"Flitt payment confirmed for {current_user.username}. Upgraded to {plan['subscription']}")

    return {
        "success": True,
        "message": f"გადახდა წარმატებით დასრულდა! ტარიფი განახლდა: {plan['name']}",
        "subscription": current_user.subscription,
        "xp": current_user.xp
    }
