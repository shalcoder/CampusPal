"""
CandidateDiscovery Agent
Fetches raw options (food, events, travel) based on category
"""
import logging
from typing import Dict, Any, List
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from shared.schemas import Candidate, DecisionCategory

logger = logging.getLogger(__name__)


class CandidateDiscoveryAgent:
    """
    CandidateDiscovery Agent
    Fetches raw options (food, events, travel)
    """
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Discover candidate options"""
        category = state["request"].category
        logger.info(f"Discovering candidates for category: {category}")
        
        # In production, this would call MCP tools or external APIs
        # For demo, we'll generate mock candidates
        candidates = await self._get_mock_candidates(category)
        
        logger.info(f"Discovered {len(candidates)} candidates")
        
        return {
            "raw_candidates": candidates
        }
    
    async def _get_mock_candidates(self, category: DecisionCategory) -> List[Candidate]:
        """Generate mock candidates for demo"""
        if category == DecisionCategory.FOOD:
            return [
                Candidate(
                    id="food_1",
                    name="Campus Café",
                    category=category,
                    description="Cozy café with vegan options",
                    location={"lat": 37.7749, "lng": -122.4194},
                    distance_km=0.5,
                    price_level=2,
                    rating=4.5,
                    estimated_time_minutes=10,
                    features=["vegan", "wifi", "outdoor seating"],
                    is_open=True
                ),
                Candidate(
                    id="food_2",
                    name="Main Canteen",
                    category=category,
                    description="Large student canteen with variety",
                    location={"lat": 37.7750, "lng": -122.4195},
                    distance_km=0.3,
                    price_level=1,
                    rating=4.0,
                    estimated_time_minutes=15,
                    features=["budget-friendly", "variety", "quick service"],
                    is_open=True
                ),
                Candidate(
                    id="food_3",
                    name="Artisan Pizza",
                    category=category,
                    description="Wood-fired pizzas",
                    location={"lat": 37.7748, "lng": -122.4196},
                    distance_km=0.8,
                    price_level=3,
                    rating=4.7,
                    estimated_time_minutes=20,
                    features=["italian", "gourmet", "takeaway"],
                    is_open=True
                ),
                Candidate(
                    id="food_4",
                    name="Healthy Bowl Bar",
                    category=category,
                    description="Fresh salads and grain bowls",
                    location={"lat": 37.7751, "lng": -122.4193},
                    distance_km=0.4,
                    price_level=3,
                    rating=4.6,
                    estimated_time_minutes=12,
                    features=["healthy", "vegetarian", "gluten-free"],
                    is_open=True
                ),
                Candidate(
                    id="food_5",
                    name="Burger Shack",
                    category=category,
                    description="Classic burgers and fries",
                    location={"lat": 37.7747, "lng": -122.4197},
                    distance_km=1.2,
                    price_level=2,
                    rating=4.2,
                    estimated_time_minutes=25,
                    features=["burgers", "casual", "quick"],
                    is_open=True
                ),
            ]
        
        elif category == DecisionCategory.EVENT:
            return [
                Candidate(
                    id="event_1",
                    name="Tech Talk: AI in Education",
                    category=category,
                    description="Guest speaker from Google AI",
                    location={"lat": 37.7752, "lng": -122.4192},
                    distance_km=0.6,
                    price_level=1,
                    rating=4.8,
                    estimated_time_minutes=15,
                    features=["tech", "educational", "free"],
                    is_open=True
                ),
                Candidate(
                    id="event_2",
                    name="Live Music Night",
                    category=category,
                    description="Student band performances",
                    location={"lat": 37.7753, "lng": -122.4191},
                    distance_km=0.9,
                    price_level=2,
                    rating=4.3,
                    estimated_time_minutes=20,
                    features=["music", "entertainment", "social"],
                    is_open=True
                ),
            ]
        
        else:
            # Generic candidates for other categories
            return [
                Candidate(
                    id="generic_1",
                    name=f"Option 1",
                    category=category,
                    description="A good option",
                    distance_km=0.5,
                    price_level=2,
                    rating=4.0,
                    estimated_time_minutes=15,
                    is_open=True
                )
            ]
