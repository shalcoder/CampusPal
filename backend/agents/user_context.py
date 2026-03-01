"""
UserContext Agent
Responsible for loading user preferences and historical data
NO business logic - pure data retrieval
"""
import logging
from typing import Dict, Any
from sqlalchemy import select
from shared.schemas import UserPreferences
from database.models import UserPreferenceModel

logger = logging.getLogger(__name__)


class UserContextAgent:
    """
    UserContext Agent
    Stores preferences, history, constraints
    No business logic
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Load user context from database"""
        logger.info(f"Loading context for user: {state['request'].user_id}")
        
        user_id = state["request"].user_id
        db = state.get("db_session")
        
        user_preferences = state.get("user_preferences")
        
        if db:
            try:
                # Fetch from database
                query = select(UserPreferenceModel).where(UserPreferenceModel.user_id == user_id)
                result = await db.execute(query)
                db_prefs = result.scalar_one_or_none()
                
                if db_prefs:
                    # Enrich state with real database preferences
                    user_preferences = UserPreferences(
                        user_id=user_id,
                        dietary_restrictions=db_prefs.dietary_restrictions or [],
                        interests=db_prefs.interests or [],
                        accessibility_needs=db_prefs.accessibility_needs or [],
                        preferred_cuisines=db_prefs.preferred_cuisines or [],
                        learning_style=db_prefs.learning_style
                    )
                    logger.info(f"Loaded database preferences for user {user_id}")
            except Exception as e:
                logger.error(f"Error fetching user preferences from DB: {e}")
        
        return {
            "user_preferences": user_preferences,
            "constraints": state.get("constraints")
        }
