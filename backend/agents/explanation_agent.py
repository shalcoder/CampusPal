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
from shared.schemas import DecisionExplanation

logger = logging.getLogger(__name__)


class ExplanationAgent:
    """
    Explanation Agent
    Generates "Why this?" using decision trace
    Must be deterministic + human-readable
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Generate explanation for the recommendation"""
        logger.info("Generating explanation...")
        
        final_recommendation = state.get("final_recommendation")
        constraints = state.get("constraints")
        scored_candidates = state.get("scored_candidates", [])
        
        if not final_recommendation:
            logger.warning("No recommendation to explain")
            return {}
        
        # Find the scored version of final recommendation
        final_scored = None
        for sc in scored_candidates:
            if sc.candidate.id == final_recommendation.id:
                final_scored = sc
                break
        
        # Build explanation
        primary_reason = self._build_primary_reason(final_recommendation, final_scored)
        constraint_satisfaction = self._check_constraint_satisfaction(final_recommendation, constraints)
        trade_offs = self._identify_trade_offs(final_scored)
        feature_contributions = final_scored.feature_scores if final_scored else {}
        
        explanation = DecisionExplanation(
            decision_id=state.get("decision_id"),
            primary_reason=primary_reason,
            constraint_satisfaction=constraint_satisfaction,
            trade_offs=trade_offs,
            feature_contributions=feature_contributions,
            agent_trace=state.get("agent_trace", [])
        )
        
        logger.info(f"Explanation generated: {primary_reason}")
        
        return {
            "explanation": explanation
        }
    
    def _build_primary_reason(self, recommendation, scored) -> str:
        """Build the primary explanation"""
        name = recommendation.name
        rating = recommendation.rating or 0
        distance = recommendation.distance_km or 0
        price = recommendation.price_level or 0
        
        reasons = []
        if rating >= 4.5:
            reasons.append(f"highly rated ({rating}/5)")
        if distance <= 0.5:
            reasons.append("very close by")
        if price <= 2:
            reasons.append("budget-friendly")
        
        if reasons:
            return f"{name} is recommended because it's {', '.join(reasons)}."
        else:
            return f"{name} best matches your preferences and constraints."
    
    def _check_constraint_satisfaction(self, recommendation, constraints) -> Dict[str, bool]:
        """Check which constraints are satisfied"""
        satisfaction = {}
        
        if constraints.max_budget:
            price = recommendation.price_level or 0
            satisfaction["budget"] = price <= constraints.max_budget
        
        if constraints.max_distance_km:
            distance = recommendation.distance_km or 0
            satisfaction["distance"] = distance <= constraints.max_distance_km
        
        if constraints.max_time_minutes:
            time = recommendation.estimated_time_minutes or 0
            satisfaction["time"] = time <= constraints.max_time_minutes
        
        if constraints.min_rating:
            rating = recommendation.rating or 0
            satisfaction["rating"] = rating >= constraints.min_rating
        
        return satisfaction
    
    def _identify_trade_offs(self, scored) -> list:
        """Identify trade-offs in the recommendation"""
        trade_offs = []
        
        if not scored:
            return trade_offs
        
        feature_scores = scored.feature_scores
        
        # Check if any feature score is low
        for feature, score in feature_scores.items():
            if score < 0.3:
                if "price" in feature:
                    trade_offs.append("Higher price point")
                elif "distance" in feature:
                    trade_offs.append("Further away")
                elif "time" in feature:
                    trade_offs.append("Longer wait time")
        
        # Check violations
        violations = scored.constraint_violations
        trade_offs.extend(violations)
        
        return trade_offs
