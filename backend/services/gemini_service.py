import google.generativeai as genai
import os
import json
from typing import Dict, Any, List

# Configure Gemini
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if GOOGLE_API_KEY:
    genai.configure(api_key=GOOGLE_API_KEY)

def get_gemini_model(model_name: str = 'gemini-2.5-flash'):
    if not GOOGLE_API_KEY:
        raise Exception("Gemini API Key is not configured.")
    return genai.GenerativeModel(model_name)

def generate_advice(model, prompt: str, image_data: Dict[str, Any] = None) -> Dict[str, Any]:
    parts = [prompt]
    if image_data:
        parts.append({
            "mime_type": image_data['mimeType'],
            "data": image_data['base64']
        })
    
    response = model.generate_content(
        parts,
        generation_config={"response_mime_type": "application/json"}
    )
    return json.loads(response.text)
