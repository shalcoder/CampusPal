"""
Multi-Agent Orchestrator using LangGraph
Coordinates the agent society for decision-making

Agent Flow:
1. UserContextAgent - Loads user data
2. ConstraintGuardianAgent - Validates constraints
3. EnvironmentSensingAgent - Gets real-time signals from Edge
4. CandidateDiscoveryAgent - Discovers options
5. OptimizationAgent - Ranks via Compute layer
6. DiversityAgent - Adds novelty
7. ExplanationAgent - Generates explanation
8. PrivacyPolicyAgent - Ensures privacy compliance
"""
import os
import sys
import logging
from typing import Dict, Any, List, TypedDict
from datetime import datetime
import uuid

from langgraph.graph import StateGraph, END
from sqlalchemy.ext.asyncio import AsyncSession
import httpx

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from shared.schemas import (
    DecisionRequest, DecisionResponse, Candidate, DecisionExplanation,
    UserPreferences, UserConstraints, ScoredCandidate
)

from agents.user_context import UserContextAgent
from agents.constraint_guardian import ConstraintGuardianAgent
from agents.environment_sensing import EnvironmentSensingAgent
from agents.candidate_discovery import CandidateDiscoveryAgent
from agents.optimization_agent import OptimizationAgent
from agents.diversity_agent import DiversityAgent
from agents.explanation_agent import ExplanationAgent
from agents.privacy_policy import PrivacyPolicyAgent

logger = logging.getLogger(__name__)


# === STATE DEFINITION ===
class AgentState(TypedDict):
    """Shared state across all agents"""
    request: DecisionRequest
    user_preferences: UserPreferences
    constraints: UserConstraints
    edge_signals: Dict[str, Any]
    raw_candidates: List[Candidate]
    scored_candidates: List[ScoredCandidate]
    final_recommendation: Candidate
    alternatives: List[Candidate]
    explanation: DecisionExplanation
    agent_trace: List[Dict[str, Any]]
    decision_id: str
    db_session: Any


class AgentOrchestrator:
    """
    Multi-Agent Orchestrator
    Uses LangGraph for explicit agent coordination
    """
    
    def __init__(self):
        self.user_context_agent = UserContextAgent()
        self.constraint_guardian = ConstraintGuardianAgent()
        self.environment_sensing = EnvironmentSensingAgent()
        self.candidate_discovery = CandidateDiscoveryAgent()
        self.optimization_agent = OptimizationAgent()
        self.diversity_agent = DiversityAgent()
        self.explanation_agent = ExplanationAgent()
        self.privacy_policy_agent = PrivacyPolicyAgent()
        
        # Build the graph
        self.graph = self._build_graph()
        logger.info("Agent Orchestrator initialized with LangGraph")
    
    def _build_graph(self) -> StateGraph:
        """Build the agent execution graph"""
        workflow = StateGraph(AgentState)
        
        # Add nodes (agents)
        workflow.add_node("user_context", self._user_context_node)
        workflow.add_node("constraint_guardian", self._constraint_guardian_node)
        workflow.add_node("environment_sensing", self._environment_sensing_node)
        workflow.add_node("candidate_discovery", self._candidate_discovery_node)
        workflow.add_node("optimization", self._optimization_node)
        workflow.add_node("diversity", self._diversity_node)
        workflow.add_node("explanation", self._explanation_node)
        workflow.add_node("privacy_policy", self._privacy_policy_node)
        
        # Define edges (flow)
        workflow.set_entry_point("user_context")
        workflow.add_edge("user_context", "constraint_guardian")
        workflow.add_edge("constraint_guardian", "environment_sensing")
        workflow.add_edge("environment_sensing", "candidate_discovery")
        workflow.add_edge("candidate_discovery", "optimization")
        workflow.add_edge("optimization", "diversity")
        workflow.add_edge("diversity", "explanation")
        workflow.add_edge("explanation", "privacy_policy")
        workflow.add_edge("privacy_policy", END)
        
        return workflow.compile()
    
    # === NODE IMPLEMENTATIONS ===
    async def _user_context_node(self, state: AgentState) -> AgentState:
        """UserContext Agent Node"""
        logger.info("Executing UserContextAgent...")
        result = await self.user_context_agent.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "UserContextAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Loaded user preferences and constraints"
        })
        return state
    
    async def _constraint_guardian_node(self, state: AgentState) -> AgentState:
        """ConstraintGuardian Agent Node"""
        logger.info("Executing ConstraintGuardianAgent...")
        result = await self.constraint_guardian.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "ConstraintGuardianAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Validated and enforced constraints"
        })
        return state
    
    async def _environment_sensing_node(self, state: AgentState) -> AgentState:
        """EnvironmentSensing Agent Node"""
        logger.info("Executing EnvironmentSensingAgent...")
        result = await self.environment_sensing.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "EnvironmentSensingAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Retrieved real-time signals from Edge"
        })
        return state
    
    async def _candidate_discovery_node(self, state: AgentState) -> AgentState:
        """CandidateDiscovery Agent Node"""
        logger.info("Executing CandidateDiscoveryAgent...")
        result = await self.candidate_discovery.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "CandidateDiscoveryAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": f"Discovered {len(state.get('raw_candidates', []))} candidates"
        })
        return state
    
    async def _optimization_node(self, state: AgentState) -> AgentState:
        """Optimization Agent Node"""
        logger.info("Executing OptimizationAgent...")
        result = await self.optimization_agent.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "OptimizationAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Ranked candidates using Compute layer"
        })
        return state
    
    async def _diversity_node(self, state: AgentState) -> AgentState:
        """Diversity Agent Node"""
        logger.info("Executing DiversityAgent...")
        result = await self.diversity_agent.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "DiversityAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Applied novelty injection"
        })
        return state
    
    async def _explanation_node(self, state: AgentState) -> AgentState:
        """Explanation Agent Node"""
        logger.info("Executing ExplanationAgent...")
        result = await self.explanation_agent.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "ExplanationAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Generated decision explanation"
        })
        return state
    
    async def _privacy_policy_node(self, state: AgentState) -> AgentState:
        """PrivacyPolicy Agent Node"""
        logger.info("Executing PrivacyPolicyAgent...")
        result = await self.privacy_policy_agent.execute(state)
        state.update(result)
        state["agent_trace"].append({
            "agent": "PrivacyPolicyAgent",
            "timestamp": datetime.utcnow().isoformat(),
            "action": "Privacy compliance verified"
        })
        return state
    
    # === MAIN EXECUTION ===
    async def execute(
        self,
        request: DecisionRequest,
        db: AsyncSession
    ) -> DecisionResponse:
        """
        Execute the multi-agent workflow
        """
        start_time = datetime.utcnow()
        
        # Initialize state
        initial_state: AgentState = {
            "request": request,
            "user_preferences": request.preferences or UserPreferences(user_id=request.user_id),
            "constraints": request.constraints,
            "edge_signals": {},
            "raw_candidates": [],
            "scored_candidates": [],
            "final_recommendation": None,
            "alternatives": [],
            "explanation": None,
            "agent_trace": [],
            "decision_id": str(uuid.uuid4()),
            "db_session": db
        }
        
        # Run the graph
        final_state = await self.graph.ainvoke(initial_state)
        
        # Calculate execution time
        execution_time = (datetime.utcnow() - start_time).total_seconds() * 1000
        
        # Build response
        response = DecisionResponse(
            decision_id=final_state["decision_id"],
            recommendation=final_state["final_recommendation"],
            alternatives=final_state["alternatives"],
            explanation=final_state["explanation"],
            timestamp=datetime.utcnow()
        )
        
        # Track execution for monitoring
        try:
            from routes.health import set_last_execution
            set_last_execution({
                "decision_id": response.decision_id,
                "duration_ms": execution_time,
                "agents_executed": [trace["agent"] for trace in final_state["agent_trace"]],
                "timestamp": datetime.utcnow().isoformat(),
                "category": request.category.value
            })
        except Exception as e:
            logger.warning(f"Failed to track execution: {e}")
        
        logger.info(f"Orchestration complete for decision {response.decision_id} in {execution_time:.0f}ms")
        
        return response
