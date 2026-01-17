"""
Simplified Backend Startup - Without Database
Runs Campus Pal backend in demo mode without PostgreSQL dependency
"""
import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="Campus Pal Backend (Demo Mode)")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "mode": "demo",
        "message": "Backend running in demo mode without database"
    }

@app.post("/recommend")
async def get_recommendation(request: dict):
    """Return a mock recommendation"""
    category = request.get("category", "food")
    
    mock_recommendations = {
        "food": {
            "name": "Campus Café",
            "description": "Your go-to spot for healthy bites and quick coffee on campus.",
            "rating": 4.5,
            "distance_km": 0.5,
            "estimated_time_minutes": 10,
            "price_level": 2,
            "features": ["vegan", "wifi", "outdoor seating", "study friendly", "coffee"]
        },
        "event": {
            "name": "Tech Talk: AI in Healthcare",
            "description": "Industry experts discuss the future of AI in medical applications.",
            "rating": 4.8,
            "distance_km": 0.3,
            "estimated_time_minutes": 5,
            "price_level": 0,
            "features": ["networking", "free snacks", "Q&A session"]
        },
        "travel": {
            "name": "Campus Shuttle - North Route",
            "description": "Direct shuttle to downtown with Wi-Fi and comfortable seating.",
            "rating": 4.2,
            "distance_km": 0.1,
            "estimated_time_minutes": 3,
            "price_level": 1,
            "features": ["wifi", "air conditioned", "frequent"]
        },
        "shopping": {
            "name": "Campus Store",
            "description": "Everything from textbooks to tech accessories and snacks.",
            "rating": 4.0,
            "distance_km": 0.4,
            "estimated_time_minutes": 8,
            "price_level": 2,
            "features": ["student discount", "textbooks", "tech accessories"]
        }
    }
    
    recommendation = mock_recommendations.get(category, mock_recommendations["food"])
    
    return {
        "decision_id": "demo_001",
        "recommendation": recommendation,
        "alternatives": [],
        "explanation": {
            "primary_reason": f"Based on your preferences and current constraints, {recommendation['name']} is the best match.",
            "constraint_satisfaction": {
                "max_budget": True,
                "max_distance": True,
                "max_time": True
            },
            "trade_offs": ["Slightly busier during lunch hours"],
            "feature_contributions": {
                "rating": 0.35,
                "distance": 0.25,
                "price": 0.20,
                "features": 0.20
            }
        },
        "timestamp": "2026-01-13T17:35:00Z"
    }

if __name__ == "__main__":
    print("🚀 Starting Campus Pal Backend (Demo Mode)")
    print("📍 http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    print("")
    uvicorn.run(app, host="0.0.0.0", port=8000)
