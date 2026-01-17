"""
UserContext Agent
Responsible for loading user preferences and historical data
NO business logic - pure data retrieval
"""
import logging
from typing import Dict, Any

logger = logging.getLogger(__name__)


class UserContextAgent:
    """
    UserContext Agent
    Stores preferences, history, constraints
    No business logic
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Load user context"""
        logger.info(f"Loading context for user: {state['request'].user_id}")
        
        # In production, this would query the database
        # For now, use what's provided in the request
        user_id = state["request"].user_id
        
        # The preferences and constraints are already in the state
        # This agent would enrich them from database/cache
        
        return {
            "user_preferences": state.get("user_preferences"),
            "constraints": state.get("constraints")
        }
