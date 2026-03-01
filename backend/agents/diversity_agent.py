"""
Diversity Agent
Injects controlled novelty to avoid filter bubbles
"""
import logging
from typing import Dict, Any
import random

logger = logging.getLogger(__name__)


from agents.llm_client import get_llm
from langchain_core.messages import HumanMessage, SystemMessage

logger = logging.getLogger(__name__)


class DiversityAgent:
    """
    Diversity Agent (LLM Upgraded)
    Injects semantic novelty using Llama 3.1 8B.
    Analyzes candidate types to ensure the user isn't trapped in a 'Filter Bubble'.
    """
    
    def __init__(self):
        self.llm = get_llm()
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Apply AI-driven diversity/novelty injection"""
        logger.info("Applying AI Semantic Diversity injection...")
        
        scored_candidates = state.get("scored_candidates", [])
        
        if not scored_candidates:
            logger.warning("No scored candidates for diversity")
            return {}
        
        # Select final recommendation (Top technical score)
        final_recommendation = scored_candidates[0].candidate if scored_candidates else None
        
        # Use LLM to select the most 'Diverse' alternatives
        # We want items that are technically good but 'different' in vibe/category
        candidates_data = [
            {"id": sc.candidate.id, "name": sc.candidate.name, "features": sc.candidate.features} 
            for sc in scored_candidates[1:10] # Look at top 10
        ]
        
        system_prompt = (
            "You are a learning diversity expert. Your goal is to select 2 alternative "
            "learning formats that are semantically different from the primary recommendation to avoid a learning filter bubble. "
            "If the primary is a passive COURSE, pick a hands-on PROJECT or an interactive WORKSHOP. "
            "Return ONLY the IDs of the 2 chosen alternatives, separated by a comma."
        )
        
        human_prompt = f"Primary: {final_recommendation.name}. Choose 2 diverse alternatives from this list: {candidates_data}"
        
        alternatives = []
        try:
            if self.llm:
                response = self.llm.invoke([
                    SystemMessage(content=system_prompt),
                    HumanMessage(content=human_prompt)
                ])
                chosen_ids = [cid.strip() for cid in response.content.split(",")]
                
                # Fetch the candidates by these IDs
                for cid in chosen_ids:
                    match = next((sc.candidate for sc in scored_candidates if sc.candidate.id == cid), None)
                    if match:
                        alternatives.append(match)
            
            # Fallback if LLM fails or returns garbage
            if len(alternatives) < 2:
                alternatives = [sc.candidate for sc in scored_candidates[1:3]]
                
        except Exception as e:
            logger.error(f"LLM Diversity failed: {e}")
            alternatives = [sc.candidate for sc in scored_candidates[1:3]]
        
        logger.info(f"AI Diversity complete. Selected: {[a.name for a in alternatives]}")
        
        return {
            "scored_candidates": scored_candidates,
            "final_recommendation": final_recommendation,
            "alternatives": alternatives[:2]
        }
