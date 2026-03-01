"""
ConstraintGuardian Agent
Enforces hard rules and rejects invalid options early
"""
import logging
from typing import Dict, Any

logger = logging.getLogger(__name__)


class ConstraintGuardianAgent:
    """
    ConstraintGuardian Agent
    Enforces hard rules
    Rejects invalid options early
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Validate and enforce constraints"""
        logger.info("Validating constraints...")
        
        constraints = state.get("constraints")
        
        # Validate constraint values
        if constraints.max_budget and constraints.max_budget < 0:
            logger.warning("Invalid budget constraint, setting to None")
            constraints.max_budget = None
        
        if constraints.max_weekly_hours and constraints.max_weekly_hours < 0:
            logger.warning("Invalid weekly hours constraint, setting to None")
            constraints.max_weekly_hours = None
        
        if constraints.min_rating and (constraints.min_rating < 0 or constraints.min_rating > 5):
            logger.warning("Invalid min rating constraint, setting to None")
            constraints.min_rating = None
        
        logger.info(f"Constraints validated: budget=${constraints.max_budget}, "
                   f"weekly_hours={constraints.max_weekly_hours}h, min_rating={constraints.min_rating} stars")
        
        return {
            "constraints": constraints
        }
