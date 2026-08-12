from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
import logging

# ლოგინგის კონფიგურაცია
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.resolve()))

try:
    from routers import auth, history, gemini_proxy, payment
    from database import engine, Base
except ImportError:
    from .routers import auth, history, gemini_proxy, payment
    from .database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

# Ensure uploads directory exists
UPLOAD_DIR = "/tmp/uploads" if os.environ.get("VERCEL") else "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app = FastAPI(title="Tese API", description="Agro-Tech AI Assistant Backend")

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Error handling request {request.url}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "სერვერზე დაფიქსირდა შეცდომა. გთხოვთ სცადოთ მოგვიანებით."},
    )

# Serve static files
app.mount("/static", StaticFiles(directory=UPLOAD_DIR), name="static")

# CORS Configuration
origins = [
    "https://www.tese.ge",
    "https://tese.ge",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
]

# Allow custom origins from environment
env_origins = os.getenv("ALLOWED_ORIGINS")
if env_origins:
    origins.extend([o.strip() for o in env_origins.split(",")])

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app",  # Support Vercel previews and production builds
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(history.router, prefix="/api/history", tags=["History"])
app.include_router(gemini_proxy.router, prefix="/api/gemini", tags=["Gemini Proxy"])
app.include_router(payment.router, prefix="/api/payment", tags=["Payment"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Tese API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)

