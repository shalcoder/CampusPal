"""
Diversity Agent
Injects controlled novelty to avoid filter bubbles
"""
import logging
from typing import Dict, Any
import random

logger = logging.getLogger(__name__)


class DiversityAgent:
    """
    Diversity Agent
    Injects controlled novelty
    Avoids filter bubbles
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Apply diversity/novelty injection"""
        logger.info("Applying diversity injection...")
        
        scored_candidates = state.get("scored_candidates", [])
        
        if not scored_candidates:
            logger.warning("No scored candidates to apply diversity to")
            return {}
        
        # Apply novelty scores
        # In production, this would use user history and embedding similarity
        for scored_candidate in scored_candidates:
            # Simulate novelty score (0-1)
            novelty = random.uniform(0.1, 0.9)
            scored_candidate.novelty_score = novelty
        
        # Select final recommendation and alternatives
        # Top candidate as recommendation
        final_recommendation = scored_candidates[0].candidate if scored_candidates else None
        
        # Next 2 as alternatives
        alternatives = [sc.candidate for sc in scored_candidates[1:3]]
        
        logger.info(f"Final recommendation: {final_recommendation.name if final_recommendation else 'None'}")
        logger.info(f"Alternatives: {len(alternatives)}")
        
        return {
            "scored_candidates": scored_candidates,
            "final_recommendation": final_recommendation,
            "alternatives": alternatives
        }
