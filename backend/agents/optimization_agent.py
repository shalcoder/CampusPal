"""
Optimization Agent
Multi-objective scoring using AMD OSS: PyTorch (ROCm-compatible)
Falls back gracefully when GPU unavailable
"""
import logging
from typing import Dict, Any
import httpx
import sys
import os
import numpy as np

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from shared.schemas import ScoredCandidate

logger = logging.getLogger(__name__)

# AMD OSS: PyTorch (ROCm-compatible)
try:
    import torch
    TORCH_AVAILABLE = True
    # Check for ROCm (AMD GPU support)
    ROCM_AVAILABLE = torch.cuda.is_available() and hasattr(torch.version, 'hip')
    logger.info(f"PyTorch available. ROCm GPU: {ROCM_AVAILABLE}")
except ImportError:
    TORCH_AVAILABLE = False
    ROCM_AVAILABLE = False
    logger.warning("PyTorch not available - using NumPy fallback")


class OptimizationAgent:
    """
    Optimization Agent
    Uses AMD OSS: PyTorch for tensor operations (ROCm-ready)
    Multi-objective scoring with Pareto-optimal selection
    """
    
    def __init__(self):
        self.compute_url = "http://compute:8002"
        self.device = self._get_compute_device()
        
    def _get_compute_device(self):
        """Detect best compute device (AMD ROCm GPU > CPU)"""
        if TORCH_AVAILABLE and ROCM_AVAILABLE:
            logger.info("Using AMD ROCm GPU acceleration")
            return torch.device('cuda')  # ROCm uses 'cuda' namespace
        elif TORCH_AVAILABLE:
            logger.info("Using CPU (ROCm GPU not available)")
            return torch.device('cpu')
        else:
            logger.info("Using NumPy (PyTorch not available)")
            return None
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Rank candidates using Compute layer or local optimization"""
        logger.info("Calling Compute layer for optimization...")
        
        candidates = state.get("raw_candidates", [])
        constraints = state.get("constraints")
        
        if not candidates:
            logger.warning("No candidates to optimize")
            return {"scored_candidates": []}
        
        # Prepare weights (multi-objective)
        weights = {
            "cost_efficiency": 0.25,
            "time_efficiency": 0.3,
            "rating": 0.2,
            "skill_match": 0.25
        }
        
        constraints_dict = {
            "max_budget": constraints.max_budget,
            "max_weekly_hours": constraints.max_weekly_hours,
            "min_rating": constraints.min_rating
        }
        
        try:
            # Try Compute layer (AMD Instinct GPU)
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.compute_url}/rank",
                    json={
                        "candidates": [c.dict() for c in candidates],
                        "weights": weights,
                        "constraints": constraints_dict
                    },
                    timeout=10.0
                )
                
                if response.status_code == 200:
                    result = response.json()
                    scored_candidates = result["ranked_candidates"]
                    logger.info(f"Received {len(scored_candidates)} ranked candidates from Compute (AMD Instinct)")
                    
                    return {
                        "scored_candidates": scored_candidates
                    }
                else:
                    logger.error(f"Compute layer returned error: {response.status_code}")
                    return self._local_optimization(candidates, constraints, weights)
        
        except Exception as e:
            logger.error(f"Error communicating with Compute layer: {e}")
            logger.info("Falling back to local optimization (AMD OSS: PyTorch/NumPy)")
            return self._local_optimization(candidates, constraints, weights)
    
    def _local_optimization(self, candidates, constraints, weights):
        """Local optimization using AMD OSS: PyTorch or NumPy fallback"""
        
        if TORCH_AVAILABLE:
            return self._pytorch_optimization(candidates, constraints, weights)
        else:
            return self._numpy_optimization(candidates, constraints, weights)
    
    def _pytorch_optimization(self, candidates, constraints, weights):
        """AMD OSS: PyTorch-based optimization (ROCm-ready)"""
        logger.info(f"Using PyTorch optimization on {self.device}")
        
        scored_candidates = []
        
        # Extract features as tensors
        for candidate in candidates:
            # Normalize features (0-1 scale)
            cost_norm = max(0, 1.0 - (candidate.cost_usd / 200.0)) if candidate.cost_usd is not None else 0.5
            time_norm = max(0, 1.0 - (candidate.time_commitment_hours / 100.0)) if candidate.time_commitment_hours is not None else 0.5
            rating_norm = (candidate.rating / 5.0) if candidate.rating is not None else 0.5
            skill_match_norm = (candidate.difficulty_level / 5.0) if candidate.difficulty_level is not None else 0.5
            
            # Create feature tensor (AMD OSS: PyTorch)
            features = torch.tensor([
                cost_norm,
                time_norm,
                rating_norm,
                skill_match_norm
            ], device=self.device, dtype=torch.float32)
            
            # Weight tensor
            weight_vector = torch.tensor([
                weights["cost_efficiency"],
                weights["time_efficiency"],
                weights["rating"],
                weights["skill_match"]
            ], device=self.device, dtype=torch.float32)
            
            # Weighted sum (tensor operation on AMD ROCm if available)
            total_score = torch.dot(features, weight_vector).item()
            
            # Check constraint violations
            violations = []
            if constraints.max_budget and candidate.cost_usd is not None and candidate.cost_usd > constraints.max_budget:
                violations.append("Exceeds budget")
            if constraints.max_weekly_hours and candidate.time_commitment_hours is not None and candidate.time_commitment_hours > (constraints.max_weekly_hours * 4):
                violations.append("Exceeds available time limit")
            if constraints.min_rating and candidate.rating and candidate.rating < constraints.min_rating:
                violations.append("Rating too low")
            
            scored = ScoredCandidate(
                candidate=candidate,
                total_score=total_score,
                feature_scores={
                    "cost_efficiency": cost_norm,
                    "time_efficiency": time_norm,
                    "rating": rating_norm,
                    "skill_match": skill_match_norm
                },
                constraint_violations=violations,
                novelty_score=0.0
            )
            scored_candidates.append(scored)
        
        # Sort by total score (descending)
        scored_candidates.sort(key=lambda x: x.total_score, reverse=True)
        
        logger.info(f"PyTorch optimization complete: {len(scored_candidates)} candidates ranked")
        
        return {"scored_candidates": scored_candidates}
    
    def _numpy_optimization(self, candidates, constraints, weights):
        """NumPy fallback optimization"""
        logger.info("Using NumPy optimization")
        
        scored_candidates = []
        
        for candidate in candidates:
            # Normalize and score each criterion
            cost_norm = max(0, 1.0 - (candidate.cost_usd / 200.0)) if candidate.cost_usd is not None else 0.5
            time_norm = max(0, 1.0 - (candidate.time_commitment_hours / 100.0)) if candidate.time_commitment_hours is not None else 0.5
            rating_norm = (candidate.rating / 5.0) if candidate.rating is not None else 0.5
            skill_match_norm = (candidate.difficulty_level / 5.0) if candidate.difficulty_level is not None else 0.5
            
            # Weighted total score
            total_score = (
                cost_norm * weights["cost_efficiency"] +
                time_norm * weights["time_efficiency"] +
                rating_norm * weights["rating"] +
                skill_match_norm * weights["skill_match"]
            )
            
            # Check constraint violations
            violations = []
            if constraints.max_budget and candidate.cost_usd is not None and candidate.cost_usd > constraints.max_budget:
                violations.append("Exceeds budget")
            if constraints.max_weekly_hours and candidate.time_commitment_hours is not None and candidate.time_commitment_hours > (constraints.max_weekly_hours * 4):
                violations.append("Exceeds available time limit")
            if constraints.min_rating and candidate.rating and candidate.rating < constraints.min_rating:
                violations.append("Rating too low")
            
            scored = ScoredCandidate(
                candidate=candidate,
                total_score=total_score,
                feature_scores={
                    "cost_efficiency": cost_norm,
                    "time_efficiency": time_norm,
                    "rating": rating_norm,
                    "skill_match": skill_match_norm
                },
                constraint_violations=violations,
                novelty_score=0.0
            )
            scored_candidates.append(scored)
        
        # Sort by total score (descending)
        scored_candidates.sort(key=lambda x: x.total_score, reverse=True)
        
        logger.info(f"NumPy optimization complete: {len(scored_candidates)} candidates ranked")
        
        return {"scored_candidates": scored_candidates}
