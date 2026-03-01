"""
Shared Pydantic schemas for Campus Pal
Used across Edge, Backend, and Compute layers
"""
from typing import Optional, List, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field
from enum import Enum


class DecisionCategory(str, Enum):
    COURSE = "course"
    PROJECT = "project"
    WORKSHOP = "workshop"
    DOCUMENTATION = "documentation"


class LearningStyle(str, Enum):
    VISUAL = "visual"
    AUDITORY = "auditory"
    KINESTHETIC = "kinesthetic"
    READING = "reading"


# === USER SCHEMAS ===
class UserPreferences(BaseModel):
    user_id: str
    learning_style: List[LearningStyle] = []
    current_skills: List[str] = []
    target_role: Optional[str] = None
    interests: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class UserConstraints(BaseModel):
    user_id: str
    max_budget: Optional[float] = None
    max_weekly_hours: Optional[int] = None
    min_rating: Optional[float] = None


# === DECISION SCHEMAS ===
class Candidate(BaseModel):
    """A single learning resource recommendation candidate"""
    id: str
    name: str
    category: DecisionCategory
    description: str
    url: Optional[str] = None 
    time_commitment_hours: Optional[float] = None
    cost_usd: Optional[int] = Field(None, ge=0)
    difficulty_level: Optional[int] = Field(1, ge=1, le=5)
    rating: Optional[float] = Field(None, ge=0, le=5)
    target_skills: List[str] = []
    features: List[str] = []
    is_active: bool = True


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
class StudyFocusSignal(BaseModel):
    """Real-time user engagement/focus detection from Ryzen edge"""
    user_id: str
    focus_score: float = Field(ge=0, le=1) # 1.0 is full focus
    fatigue_level: float = Field(ge=0, le=1)
    session_duration_minutes: int
    confidence: float = Field(ge=0, le=1)
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class SkillDemandSignal(BaseModel):
    """Real-time job market skill demand pulse"""
    skill_name: str
    demand_trend: float = Field(ge=-1.0, le=1.0) # -1 dropping, 1 surging
    job_postings_count: int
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
