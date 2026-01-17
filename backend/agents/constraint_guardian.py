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
        
        if constraints.max_time_minutes and constraints.max_time_minutes < 0:
            logger.warning("Invalid time constraint, setting to None")
            constraints.max_time_minutes = None
        
        if constraints.max_distance_km and constraints.max_distance_km < 0:
            logger.warning("Invalid distance constraint, setting to None")
            constraints.max_distance_km = None
        
        logger.info(f"Constraints validated: budget=${constraints.max_budget}, "
                   f"time={constraints.max_time_minutes}min, distance={constraints.max_distance_km}km")
        
        return {
            "constraints": constraints
        }
