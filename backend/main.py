"""
AMD EPYC Backend Layer - Main API & Orchestrator
Target Hardware: AMD EPYC CPUs
Stack: FastAPI + LangGraph + PostgreSQL + Redis

Responsibilities:
- API Gateway
- Multi-agent orchestration
- MCP tool coordination
- Database management
"""
import os
import sys
import logging
from typing import Optional, List
from datetime import datetime
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
import httpx

# Add parent directory to path for shared imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from shared.schemas import (
    DecisionRequest, DecisionResponse, Candidate, DecisionCategory,
    UserPreferences, UserConstraints, HealthCheckResponse, UserFeedback
)

# Import agents
from agents.orchestrator import AgentOrchestrator
from database.db import get_db, init_db
from database.models import User, UserPreferenceModel, UserFeedbackModel
from sqlalchemy import select

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# === LIFESPAN MANAGEMENT ===
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events"""
    logger.info("Starting Campus Pal Backend...")
    
    # Initialize database
    await init_db()
    logger.info("Database initialized")
    
    # Initialize orchestrator
    global orchestrator
    orchestrator = AgentOrchestrator()
    logger.info("Agent Orchestrator initialized")
    
    yield
    
    logger.info("Shutting down Campus Pal Backend...")


# Initialize FastAPI
app = FastAPI(
    title="Campus Pal - Backend API",
    description="AMD EPYC-powered Orchestration & API Gateway",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global orchestrator instance
orchestrator: Optional[AgentOrchestrator] = None

# Import and include health routes
from routes.health import router as health_router, set_last_execution
app.include_router(health_router)


# === HEALTH CHECK ===
@app.get("/health", response_model=HealthCheckResponse)
async def health_check():
    """Health check endpoint"""
    # Check service health
    edge_healthy = await check_service_health("http://edge:8001/health")
    compute_healthy = await check_service_health("http://compute:8002/health")
    
    return HealthCheckResponse(
        service_name="backend",
        status="healthy",
        version="1.0.0",
        timestamp=datetime.utcnow(),
        details={
            "edge_service": "healthy" if edge_healthy else "unreachable",
            "compute_service": "healthy" if compute_healthy else "unreachable",
            "orchestrator": "initialized" if orchestrator else "not_initialized"
        }
    )


async def check_service_health(url: str) -> bool:
    """Check if a service is healthy"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=5.0)
            return response.status_code == 200
    except Exception as e:
        # Lower log level to debug to avoid spamming the console when services are intentionally offline
        logger.debug(f"Health check failed for {url}: {e}")
        return False


# === MAIN API ENDPOINTS ===
@app.post("/recommend", response_model=DecisionResponse)
async def get_recommendation(
    request: DecisionRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Get AI-powered recommendation
    
    Flow:
    1. User sends decision request
    2. Backend orchestrates multi-agent system
    3. Agents call MCP tools
    4. Edge provides real-time signals
    5. Compute performs optimization
    6. Explanation generated
    7. Decision returned
    """
    try:
        logger.info(f"Recommendation request for user {request.user_id}, category: {request.category}")
        
        if not orchestrator:
            raise HTTPException(status_code=503, detail="Orchestrator not initialized")
        
        # Execute agent orchestration
        decision_response = await orchestrator.execute(
            request=request,
            db=db
        )
        
        logger.info(f"Recommendation generated: {decision_response.recommendation.name}")
        
        return decision_response
    
    except Exception as e:
        logger.error(f"Error generating recommendation: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/feedback")
async def submit_feedback(
    feedback: UserFeedback,
    db: AsyncSession = Depends(get_db)
):
    """Submit user feedback on recommendation"""
    try:
        logger.info(f"Feedback received for decision {feedback.decision_id}")
        
        # Store feedback in database
        db_feedback = UserFeedbackModel(
            decision_id=feedback.decision_id,
            user_id=feedback.user_id,
            rating=feedback.rating,
            comments=feedback.comments
        )
        db.add(db_feedback)
        await db.commit()
        
        return {
            "status": "success",
            "message": "Feedback recorded in database"
        }
    
    except Exception as e:
        logger.error(f"Error recording feedback: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/user/{user_id}/preferences", response_model=UserPreferences)
async def get_user_preferences(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get user preferences"""
    try:
        # Fetch from database
        query = select(UserPreferenceModel).where(UserPreferenceModel.user_id == user_id)
        result = await db.execute(query)
        db_prefs = result.scalar_one_or_none()
        
        if db_prefs:
            return UserPreferences(
                user_id=user_id,
                dietary_restrictions=db_prefs.dietary_restrictions or [],
                interests=db_prefs.interests or [],
                accessibility_needs=db_prefs.accessibility_needs or [],
                preferred_cuisines=db_prefs.preferred_cuisines or [],
                learning_style=db_prefs.learning_style
            )
            
        # If no preferences exist, return empty
        return UserPreferences(
            user_id=user_id,
            dietary_restrictions=[],
            interests=[],
            accessibility_needs=[],
            preferred_cuisines=[]
        )
    
    except Exception as e:
        logger.error(f"Error fetching preferences: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.put("/user/{user_id}/preferences")
async def update_user_preferences(
    user_id: str,
    preferences: UserPreferences,
    db: AsyncSession = Depends(get_db)
):
    """Update user preferences"""
    try:
        # Check if user exists, if not create them (for demo purposes)
        # In a real app, User creation happens at signup
        user_query = select(User).where(User.id == user_id)
        result = await db.execute(user_query)
        user = result.scalar_one_or_none()
        
        if not user:
            user = User(id=user_id, name="Demo User", email=f"{user_id}@example.com")
            db.add(user)
            await db.commit()
            
        # Update or create preferences
        pref_query = select(UserPreferenceModel).where(UserPreferenceModel.user_id == user_id)
        result = await db.execute(pref_query)
        db_prefs = result.scalar_one_or_none()
        
        if not db_prefs:
            db_prefs = UserPreferenceModel(user_id=user_id)
            db.add(db_prefs)
            
        db_prefs.dietary_restrictions = preferences.dietary_restrictions
        db_prefs.interests = preferences.interests
        db_prefs.accessibility_needs = preferences.accessibility_needs
        db_prefs.preferred_cuisines = preferences.preferred_cuisines
        if hasattr(preferences, 'learning_style'):
            db_prefs.learning_style = preferences.learning_style
            
        await db.commit()
        logger.info(f"Updated preferences in DB for user {user_id}")
        
        return {
            "status": "success",
            "message": "Preferences updated in database"
        }
    
    except Exception as e:
        logger.error(f"Error updating preferences: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "service": "Campus Pal Backend",
        "target_hardware": "AMD EPYC CPUs",
        "stack": "FastAPI + LangGraph + PostgreSQL + Redis",
        "status": "operational",
        "api_docs": "/docs"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
