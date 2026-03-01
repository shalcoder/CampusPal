"""
CandidateDiscovery Agent
Fetches raw options (food, events, travel) based on category
"""
import logging
from typing import Dict, Any, List
import sys
import os
import json
import uuid

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from shared.schemas import Candidate, DecisionCategory
from agents.llm_client import get_llm
from langchain_core.messages import SystemMessage, HumanMessage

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
        # For our dynamic setup, we'll try to generate candidates using the LLM
        candidates = await self._discover_candidates(category, state)
        
        # Fallback to mock if generation fails
        if not candidates:
            logger.warning("Dynamic generation failed, falling back to mock candidates")
            candidates = await self._get_mock_candidates(category)
        
        logger.info(f"Discovered {len(candidates)} candidates")
        
        return {
            "raw_candidates": candidates
        }
    
    async def _discover_candidates(self, category: DecisionCategory, state: Dict[str, Any]) -> List[Candidate]:
        """Use LLM to dynamically generate realistic candidates"""
        llm = get_llm()
        if not llm:
            return []
            
        prefs = state.get("user_preferences")
        context_str = f"Interests: {prefs.interests if prefs else 'General'}"
        
        system_prompt = f"""
You are an expert AI educational advisor.
Create 3 realistic, high-quality candidates for a {category.value} based on the user's context.
Respond ONLY with a valid JSON array of objects.
Do NOT wrap the JSON in markdown code blocks like ```json ... ```. Just return the raw JSON array.
Each object MUST have these EXACT keys:
- "name": string (the title)
- "description": string (short overview)
- "url": string (a realistic URL)
- "time_commitment_hours": float
- "cost_usd": float
- "difficulty_level": integer 1-5
- "rating": float 1.0-5.0
- "target_skills": array of strings
- "features": array of strings
"""
        user_prompt = f"User Context:\n{context_str}\n\nGenerate 3 {category.value} candidates."
        
        try:
            logger.info("Calling LLM for dynamic candidate generation...")
            messages = [
                SystemMessage(content=system_prompt),
                HumanMessage(content=user_prompt)
            ]
            
            response = await llm.ainvoke(messages)
            content = response.content.strip()
            
            # Clean up potential markdown formatting from LLM
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
                
            raw_candidates = json.loads(content)
            
            candidates = []
            for item in raw_candidates:
                candidates.append(Candidate(
                    id=f"{category.value}_{uuid.uuid4().hex[:8]}",
                    name=item.get("name", "Generated Option"),
                    category=category,
                    description=item.get("description", ""),
                    url=item.get("url", "#"),
                    time_commitment_hours=float(item.get("time_commitment_hours", 10.0)),
                    cost_usd=float(item.get("cost_usd", 0.0)),
                    difficulty_level=int(item.get("difficulty_level", 3)),
                    rating=float(item.get("rating", 4.0)),
                    target_skills=item.get("target_skills", []),
                    features=item.get("features", []),
                    is_active=True
                ))
            return candidates
        except Exception as e:
            logger.error(f"Error parsing LLM candidates: {e}")
            return []
            
    async def _get_mock_candidates(self, category: DecisionCategory) -> List[Candidate]:
        """Generate mock educational candidates for demo"""
        if category == DecisionCategory.COURSE:
            return [
                Candidate(
                    id="course_1",
                    name="Advanced Deep Learning with PyTorch",
                    category=category,
                    description="Master ROCm and PyTorch optimization for AMD Instinct GPUs.",
                    url="https://coursera.org/advanced-dl",
                    time_commitment_hours=40.0,
                    cost_usd=49,
                    difficulty_level=4,
                    rating=4.8,
                    target_skills=["PyTorch", "ROCm", "Deep Learning", "Tensor Ops"],
                    features=["Video Lectures", "Lab Assignments", "Certificate"],
                    is_active=True
                ),
                Candidate(
                    id="course_2",
                    name="Introduction to Machine Learning",
                    category=category,
                    description="Fundamentals of ML using Python and scikit-learn.",
                    url="https://edx.org/intro-ml",
                    time_commitment_hours=20.0,
                    cost_usd=0,
                    difficulty_level=2,
                    rating=4.5,
                    target_skills=["Python", "scikit-learn", "Data Science"],
                    features=["Free Audit", "Self-paced", "Beginner Friendly"],
                    is_active=True
                ),
                Candidate(
                    id="course_3",
                    name="ONNX Runtime for Edge Devices",
                    category=category,
                    description="Deploying efficient AI models to AMD Ryzen Edge processors.",
                    url="https://udacity.com/onnx-edge",
                    time_commitment_hours=15.0,
                    cost_usd=199,
                    difficulty_level=3,
                    rating=4.7,
                    target_skills=["ONNX", "Edge AI", "Model Quantization"],
                    features=["Industry Project", "Mentorship"],
                    is_active=True
                ),
            ]
        
        elif category == DecisionCategory.PROJECT:
            return [
                Candidate(
                    id="proj_1",
                    name="Build a Multi-Agent LLM Orchestrator",
                    category=category,
                    description="Hands-on open source contribution to a LangGraph-based system.",
                    url="https://github.com/example/multi-agent",
                    time_commitment_hours=25.0,
                    cost_usd=0,
                    difficulty_level=4,
                    rating=4.9,
                    target_skills=["LangGraph", "Python", "Llama 3.1", "System Architecture"],
                    features=["Open Source", "Portfolio Builder", "Collaborative"],
                    is_active=True
                ),
                Candidate(
                    id="proj_2",
                    name="Webcam Focus Tracker (Computer Vision)",
                    category=category,
                    description="Build an ONNX-based app to track study focus via webcam.",
                    url="https://github.com/example/focus-tracker",
                    time_commitment_hours=10.0,
                    cost_usd=0,
                    difficulty_level=3,
                    rating=4.6,
                    target_skills=["OpenCV", "ONNX", "JavaScript"],
                    features=["Quick Project", "Visual Feedback"],
                    is_active=True
                ),
            ]
            
        elif category == DecisionCategory.WORKSHOP:
            return [
                Candidate(
                    id="workshop_1",
                    name="AMD Slingshot Hackathon Readiness",
                    category=category,
                    description="Weekend bootcamp preparing teams for the AMD hackathon.",
                    url="https://amdslingshot.in/bootcamp",
                    time_commitment_hours=12.0,
                    cost_usd=0,
                    difficulty_level=3,
                    rating=4.9,
                    target_skills=["Ideation", "Pitching", "AMD Stack Overview"],
                    features=["Live Mentors", "Networking", "Intensive"],
                    is_active=True
                )
            ]
        
        else:
            # Generic candidates for other categories
            return [
                Candidate(
                    id="generic_1",
                    name=f"Intro to {category.value.title()}",
                    category=category,
                    description="A foundational exploration of topic.",
                    time_commitment_hours=10.0,
                    cost_usd=20,
                    difficulty_level=2,
                    rating=4.0,
                    target_skills=["Fundamentals"],
                    is_active=True
                )
            ]
