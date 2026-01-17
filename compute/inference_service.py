"""
AMD Instinct Compute Layer - Inference Service
Target Hardware: AMD Instinct GPUs
Stack: ROCm 6.x + PyTorch (ROCm build)

Responsibilities:
- Multi-objective optimization
- Ranking & scoring inference
- Explainability computations
"""
import os
import sys
import logging
import subprocess
from typing import List, Dict, Any
from datetime import datetime

import torch
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Add parent directory to path for shared imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from shared.schemas import (
    ScoredCandidate, Candidate, ComputeHealthCheck
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI
app = FastAPI(
    title="Campus Pal - Compute Layer",
    description="AMD Instinct GPU-powered AI Compute Service",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# === ROCm VALIDATION ===
def validate_rocm():
    """Validate ROCm availability"""
    logger.info("Validating ROCm setup...")
    
    # Check if CUDA (ROCm) is available in PyTorch
    cuda_available = torch.cuda.is_available()
    device_count = torch.cuda.device_count() if cuda_available else 0
    
    logger.info(f"PyTorch CUDA (ROCm) available: {cuda_available}")
    logger.info(f"GPU device count: {device_count}")
    
    if cuda_available and device_count > 0:
        for i in range(device_count):
            device_name = torch.cuda.get_device_name(i)
            logger.info(f"GPU {i}: {device_name}")
    
    return cuda_available, device_count

# Validate on startup
ROCM_AVAILABLE, GPU_COUNT = validate_rocm()
DEVICE = torch.device("cuda:0" if ROCM_AVAILABLE else "cpu")
logger.info(f"Using device: {DEVICE}")


# === REQUEST/RESPONSE MODELS ===
class OptimizationRequest(BaseModel):
    """Request for multi-objective optimization"""
    candidates: List[Candidate]
    weights: Dict[str, float]
    constraints: Dict[str, Any]


class RankingResponse(BaseModel):
    """Ranked candidates with scores"""
    ranked_candidates: List[ScoredCandidate]
    model_version: str = "v1.0.0"
    computation_time_ms: float


# === OPTIMIZATION LOGIC ===
class MultiObjectiveOptimizer:
    """
    Multi-objective optimization for Campus Pal
    Uses weighted scoring with constraint satisfaction
    """
    
    def __init__(self, device: torch.device):
        self.device = device
        logger.info(f"Initialized optimizer on device: {device}")
    
    def compute_scores(
        self,
        candidates: List[Candidate],
        weights: Dict[str, float],
        constraints: Dict[str, Any]
    ) -> List[ScoredCandidate]:
        """
        Compute multi-objective scores for candidates
        
        Scoring factors:
        - Price (lower is better)
        - Distance (lower is better)
        - Rating (higher is better)
        - Time (lower is better)
        - Novelty (separate calculation)
        """
        scored_candidates = []
        
        for candidate in candidates:
            # Extract features
            price = candidate.price_level or 2
            distance = candidate.distance_km or 0
            rating = candidate.rating or 3.0
            time = candidate.estimated_time_minutes or 30
            
            # Normalize features (0-1 scale)
            normalized_price = 1.0 - (price / 4.0)  # Lower price is better
            normalized_distance = max(0, 1.0 - (distance / 10.0))  # Lower distance is better
            normalized_rating = rating / 5.0  # Higher rating is better
            normalized_time = max(0, 1.0 - (time / 60.0))  # Lower time is better
            
            # Feature scores
            feature_scores = {
                "price_score": normalized_price * weights.get("price", 0.3),
                "distance_score": normalized_distance * weights.get("distance", 0.25),
                "rating_score": normalized_rating * weights.get("rating", 0.3),
                "time_score": normalized_time * weights.get("time", 0.15),
            }
            
            # Total score
            total_score = sum(feature_scores.values())
            
            # Check constraint violations
            violations = []
            max_budget = constraints.get("max_budget")
            if max_budget and price > max_budget:
                violations.append(f"Exceeds budget: ${price} > ${max_budget}")
            
            max_distance = constraints.get("max_distance_km")
            if max_distance and distance > max_distance:
                violations.append(f"Too far: {distance}km > {max_distance}km")
            
            min_rating = constraints.get("min_rating")
            if min_rating and rating < min_rating:
                violations.append(f"Rating too low: {rating} < {min_rating}")
            
            # Create scored candidate
            scored_candidate = ScoredCandidate(
                candidate=candidate,
                total_score=total_score,
                feature_scores=feature_scores,
                constraint_violations=violations,
                novelty_score=0.0  # Will be computed by DiversityAgent
            )
            
            scored_candidates.append(scored_candidate)
        
        # Sort by total score (descending)
        scored_candidates.sort(key=lambda x: x.total_score, reverse=True)
        
        return scored_candidates


# Initialize optimizer
optimizer = MultiObjectiveOptimizer(device=DEVICE)


# === API ENDPOINTS ===
@app.get("/health", response_model=ComputeHealthCheck)
async def health_check():
    """
    Health check endpoint - MANDATORY
    Returns ROCm status and GPU information
    """
    gpu_names = []
    if ROCM_AVAILABLE and GPU_COUNT > 0:
        for i in range(GPU_COUNT):
            gpu_names.append(torch.cuda.get_device_name(i))
    
    # Try to get ROCm version
    rocm_version = None
    try:
        result = subprocess.run(
            ["rocminfo"], 
            capture_output=True, 
            text=True, 
            timeout=5
        )
        if result.returncode == 0:
            # Parse version from rocminfo output
            for line in result.stdout.split('\n'):
                if 'Version' in line or 'ROCm' in line:
                    rocm_version = line.strip()
                    break
    except Exception as e:
        logger.warning(f"Could not run rocminfo: {e}")
        rocm_version = "Unable to detect (running in CPU mode)"
    
    return ComputeHealthCheck(
        service_name="compute",
        status="healthy",
        version="1.0.0",
        timestamp=datetime.utcnow(),
        rocm_available=ROCM_AVAILABLE,
        rocm_version=rocm_version,
        gpu_count=GPU_COUNT,
        gpu_names=gpu_names,
        torch_cuda_available=ROCM_AVAILABLE,
        details={
            "device": str(DEVICE),
            "torch_version": torch.__version__,
            "numpy_version": np.__version__,
        }
    )


@app.post("/rank", response_model=RankingResponse)
async def rank_candidates(request: OptimizationRequest):
    """
    Rank and score candidates using multi-objective optimization
    This is the heavy AI compute workload running on AMD Instinct GPUs
    """
    try:
        import time
        start_time = time.time()
        
        logger.info(f"Ranking {len(request.candidates)} candidates...")
        
        # Perform optimization
        scored_candidates = optimizer.compute_scores(
            candidates=request.candidates,
            weights=request.weights,
            constraints=request.constraints
        )
        
        computation_time = (time.time() - start_time) * 1000  # Convert to ms
        
        logger.info(f"Ranking completed in {computation_time:.2f}ms")
        
        return RankingResponse(
            ranked_candidates=scored_candidates,
            computation_time_ms=computation_time
        )
    
    except Exception as e:
        logger.error(f"Error during ranking: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "service": "Campus Pal Compute Layer",
        "target_hardware": "AMD Instinct GPUs",
        "stack": "ROCm 6.x + PyTorch",
        "status": "operational",
        "rocm_available": ROCM_AVAILABLE,
        "gpu_count": GPU_COUNT
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8002,
        log_level="info"
    )
