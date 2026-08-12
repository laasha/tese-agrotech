import base64
import uuid
import os
from typing import Optional

UPLOAD_DIR = "/tmp/uploads" if os.environ.get("VERCEL") else "uploads"
# 15MB limit (base64 string is approx 33% larger than binary)
MAX_SIZE = 20 * 1024 * 1024

def save_image_from_base64(base64_str: str) -> str:
    """დეკოდირებს Base64-ს და ინახავს ფაილად ან აბრუნებს Data URI-ს Vercel-ზე."""
    if len(base64_str) > MAX_SIZE:
        raise ValueError("სურათის ზომა აღემატება 15MB-ს. გთხოვთ ატვირთოთ უფრო მცირე ზომის ფოტო.")

    # Vercel-ზე დროებითი დისკის თავიდან ასარიდებლად ვაბრუნებთ Data URI-ს
    if os.environ.get("VERCEL"):
        if not base64_str.startswith("data:image"):
            clean_base64 = base64_str.split(",")[1] if "," in base64_str else base64_str
            return f"data:image/jpeg;base64,{clean_base64}"
        return base64_str

    if "," in base64_str:
        clean_base64 = base64_str.split(",")[1]
    else:
        clean_base64 = base64_str
    
    image_binary = base64.b64decode(clean_base64)
    filename = f"{uuid.uuid4()}.jpg"
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    filepath = os.path.join(UPLOAD_DIR, filename)
    
    with open(filepath, "wb") as f:
        f.write(image_binary)
        
    return f"/static/{filename}"

