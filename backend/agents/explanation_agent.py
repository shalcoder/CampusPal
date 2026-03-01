"""
Explanation Agent
Generates "Why this?" explanations using decision trace
Must be deterministic + human-readable
"""
import logging
from typing import Dict, Any
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from agents.llm_client import get_llm
from langchain_core.messages import HumanMessage, SystemMessage
from shared.schemas import DecisionExplanation

logger = logging.getLogger(__name__)


class ExplanationAgent:
    """
    Explanation Agent (LLM Upgraded)
    Uses Llama 3.1 8B (AMD Cloud) to generate persuasive, 
    natural reasoning based on real-time decision trace.
    """
    
    def __init__(self):
        self.llm = get_llm()
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Generate high-quality LLM explanation for the recommendation"""
        logger.info("Generating AI-powered explanation with Llama 3.1...")
        
        final_recommendation = state.get("final_recommendation")
        constraints = state.get("constraints")
        scored_candidates = state.get("scored_candidates", [])
        edge_signals = state.get("edge_signals", {})
        
        if not final_recommendation:
            logger.warning("No recommendation to explain")
            return {}
        
        # Build context for the LLM
        final_scored = next((sc for sc in scored_candidates if sc.candidate.id == final_recommendation.id), None)
        
        # Prepare the LLM Prompt
        system_prompt = (
            "You are 'Skill-Sync', an intelligent and supportive educational strategist. "
            "Explain clearly and persuasively why this learning resource (course, project, etc.) was chosen. "
            "Be conversational, honest, and tie it back to their career goals, mentioning factors like Cost, Time Commitment, and Skill Relevance. "
            "Highlight why this satisfies the user's constraints (e.g. fitting within their weekly hour limit or budget). "
            "Provide the explanation in English, but use motivating and encouraging language."
        )
        
        # Data payload for the LLM context
        context_data = {
            "name": final_recommendation.name,
            "description": final_recommendation.description,
            "rating": final_recommendation.rating,
            "cost_usd": final_recommendation.cost_usd,
            "time_commitment_hours": final_recommendation.time_commitment_hours,
            "difficulty_level": final_recommendation.difficulty_level,
            "target_skills": final_recommendation.target_skills,
            "features": final_recommendation.features,
            "constraints": {
                "max_budget": constraints.max_budget,
                "max_weekly_hours": constraints.max_weekly_hours,
                "min_rating": constraints.min_rating
            },
            "edge_signals": edge_signals
        }
        
        human_prompt = f"Explain why {final_recommendation.name} is the best choice based on this decision context: {context_data}. " \
                       f"Mention any trade-offs if applicable (e.g. further but better quality)."
        
        try:
            # Execute LLM call (Running on AMD Cloud / ROCm)
            if self.llm:
                response = self.llm.invoke([
                    SystemMessage(content=system_prompt),
                    HumanMessage(content=human_prompt)
                ])
                primary_reason = response.content
            else:
                # Fallback to simple logic if LLM offline
                primary_reason = f"{final_recommendation.name} is chosen as it best matches your preferences."
        except Exception as e:
            logger.error(f"LLM Explanation failed: {e}")
            primary_reason = f"{final_recommendation.name} is recommended based on current real-time metrics."
        
        # Enrich the meta-data
        constraint_satisfaction = self._check_constraint_satisfaction(final_recommendation, constraints)
        feature_contributions = final_scored.feature_scores if final_scored else {}
        
        explanation = DecisionExplanation(
            decision_id=state.get("decision_id"),
            primary_reason=primary_reason,
            constraint_satisfaction=constraint_satisfaction,
            trade_offs=[], # LLM handles this in primary_reason now
            feature_contributions=feature_contributions,
            agent_trace=state.get("agent_trace", [])
        )
        
        logger.info(f"AI Explanation generated: {primary_reason[:50]}...")
        
        return {
            "explanation": explanation
        }
    
    def _check_constraint_satisfaction(self, recommendation, constraints) -> Dict[str, bool]:
        """Quick Boolean check for technical transparency"""
        satisfaction = {}
        if constraints.max_budget:
            satisfaction["budget"] = (recommendation.cost_usd or 0) <= constraints.max_budget
        if constraints.max_weekly_hours:
            satisfaction["time"] = (recommendation.time_commitment_hours or 0) <= (constraints.max_weekly_hours * 4)
        return satisfaction
