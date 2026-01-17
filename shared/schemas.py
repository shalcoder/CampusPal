"""
Shared Pydantic schemas for Campus Pal
Used across Edge, Backend, and Compute layers
"""
from typing import Optional, List, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field
from enum import Enum


# === ENUMS ===
class DecisionCategory(str, Enum):
    FOOD = "food"
    EVENT = "event"
    TRAVEL = "travel"
    SHOPPING = "shopping"


class DietaryRestriction(str, Enum):
    NONE = "none"
    VEGETARIAN = "vegetarian"
    VEGAN = "vegan"
    GLUTEN_FREE = "gluten_free"
    HALAL = "halal"
    KOSHER = "kosher"


# === USER SCHEMAS ===
class UserPreferences(BaseModel):
    user_id: str
    dietary_restrictions: List[DietaryRestriction] = []
    interests: List[str] = []
    accessibility_needs: List[str] = []
    preferred_cuisines: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class UserConstraints(BaseModel):
    user_id: str
    max_budget: Optional[float] = None
    max_time_minutes: Optional[int] = None
    max_distance_km: Optional[float] = None
    must_be_open_now: bool = True
    min_rating: Optional[float] = None


# === DECISION SCHEMAS ===
class Candidate(BaseModel):
    """A single recommendation candidate"""
    id: str
    name: str
    category: DecisionCategory
    description: str
    location: Optional[Dict[str, float]] = None  # {lat, lng}
    distance_km: Optional[float] = None
    price_level: Optional[int] = Field(None, ge=1, le=4)
    rating: Optional[float] = Field(None, ge=0, le=5)
    estimated_time_minutes: Optional[int] = None
    features: List[str] = []
    is_open: bool = True


class ScoredCandidate(BaseModel):
    """Candidate with optimization scores"""
    candidate: Candidate
    total_score: float
    feature_scores: Dict[str, float]
    constraint_violations: List[str] = []
    novelty_score: float = 0.0


class DecisionExplanation(BaseModel):
    """Why this recommendation?"""
    decision_id: str
    primary_reason: str
    constraint_satisfaction: Dict[str, bool]
    trade_offs: List[str] = []
    feature_contributions: Dict[str, float]
    agent_trace: List[Dict[str, Any]] = []


class DecisionRequest(BaseModel):
    """User's decision request"""
    user_id: str
    category: DecisionCategory
    constraints: UserConstraints
    preferences: Optional[UserPreferences] = None
    context: Optional[Dict[str, Any]] = None


class DecisionResponse(BaseModel):
    """Final recommendation response"""
    decision_id: str
    recommendation: Candidate
    alternatives: List[Candidate] = []
    explanation: DecisionExplanation
    timestamp: datetime = Field(default_factory=datetime.utcnow)


# === EDGE SIGNAL SCHEMAS ===
class QueueSignal(BaseModel):
    """Real-time queue detection from edge"""
    location_id: str
    queue_length: int
    estimated_wait_minutes: int
    crowdedness_level: int = Field(ge=0, le=10)
    confidence: float = Field(ge=0, le=1)
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class OccupancySignal(BaseModel):
    """Real-time occupancy from edge"""
    location_id: str
    current_occupancy: int
    max_capacity: int
    occupancy_percentage: float = Field(ge=0, le=100)
    timestamp: datetime = Field(default_factory=datetime.utcnow)


# === MCP TOOL SCHEMAS ===
class MCPToolRequest(BaseModel):
    """Generic MCP tool request"""
    tool_name: str
    parameters: Dict[str, Any]


class MCPToolResponse(BaseModel):
    """Generic MCP tool response"""
    tool_name: str
    success: bool
    data: Optional[Any] = None
    error: Optional[str] = None


# === HEALTH CHECK SCHEMAS ===
class HealthCheckResponse(BaseModel):
    """Service health check response"""
    service_name: str
    status: str
    version: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    details: Optional[Dict[str, Any]] = None


class ComputeHealthCheck(HealthCheckResponse):
    """Compute layer specific health check"""
    rocm_available: bool
    rocm_version: Optional[str] = None
    gpu_count: int
    gpu_names: List[str] = []
    torch_cuda_available: bool  # Maps to ROCm


# === FEEDBACK SCHEMAS ===
class UserFeedback(BaseModel):
    """User feedback on recommendation"""
    decision_id: str
    user_id: str
    rating: int = Field(ge=1, le=5)
    accepted: bool
    feedback_text: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)
