"""
Simplified Backend Startup - Without Database
Runs Skill-Sync backend in demo mode without PostgreSQL dependency
"""
import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="Skill-Sync Backend (Demo Mode)")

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
        "course": {
            "name": "Machine Learning Specialization",
            "description": "Master fundamentals of AI and ML with PyTorch.",
            "rating": 4.9,
            "difficulty_level": 3,
            "time_commitment_hours": 15,
            "cost_usd": 49,
            "target_skills": ["Python", "PyTorch", "Math"],
            "features": ["video lectures", "labs", "certificate"]
        },
        "project": {
            "name": "Build a RAG Chatbot",
            "description": "Hands-on project to build a Retrieval-Augmented Generation system.",
            "rating": 4.7,
            "difficulty_level": 4,
            "time_commitment_hours": 20,
            "cost_usd": 0,
            "target_skills": ["LangChain", "Vector DB", "LLMs"],
            "features": ["portfolio ready", "open source", "mentorship"]
        },
        "workshop": {
            "name": "AMD ROCm Deep Dive",
            "description": "Learn to optimize ML models for AMD hardware interactively.",
            "rating": 4.8,
            "difficulty_level": 5,
            "time_commitment_hours": 8,
            "cost_usd": 199,
            "target_skills": ["ROCm", "HIP", "Performance Tuning"],
            "features": ["live instructor", "cloud compute provided", "Q&A"]
        },
        "documentation": {
            "name": "FastAPI Official Docs",
            "description": "Comprehensive guide to building APIs with Python.",
            "rating": 5.0,
            "difficulty_level": 2,
            "time_commitment_hours": 5,
            "cost_usd": 0,
            "target_skills": ["FastAPI", "Python", "REST API"],
            "features": ["free", "searchable", "code examples"]
        }
    }
    
    recommendation = mock_recommendations.get(category, mock_recommendations["course"])
    
    return {
        "decision_id": "demo_001",
        "recommendation": recommendation,
        "alternatives": [],
        "explanation": {
            "primary_reason": f"Based on your learning style and constraints, {recommendation['name']} is the best match.",
            "constraint_satisfaction": {
                "max_budget": True,
                "max_weekly_hours": True,
                "min_rating": True
            },
            "trade_offs": ["Requires some prior programming experience"],
            "feature_contributions": {
                "rating": 0.35,
                "difficulty_match": 0.25,
                "cost_efficiency": 0.20,
                "skill_match": 0.20
            }
        },
        "timestamp": "2026-01-13T17:35:00Z"
    }

if __name__ == "__main__":
    print("🚀 Starting Skill-Sync Backend (Demo Mode)")
    print("📍 http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    print("")
    uvicorn.run(app, host="0.0.0.0", port=8000)
