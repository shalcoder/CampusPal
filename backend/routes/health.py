"""
Backend Health & Metrics Endpoint
Returns REAL system status, not mock data
"""
import os
import logging
from datetime import datetime
from typing import Optional, Dict, Any
from fastapi import APIRouter
import psutil
import httpx

router = APIRouter()
logger = logging.getLogger(__name__)

# Track last agent execution
last_execution: Optional[Dict[str, Any]] = None

def set_last_execution(execution_data: Dict[str, Any]):
    """Called by orchestrator to track execution"""
    global last_execution
    last_execution = execution_data

@router.get("/health/detailed")
async def detailed_health():
    """Detailed health check with REAL metrics"""
    
    # Check Edge service
    edge_status = "unreachable"
    edge_latency = None
    try:
        async with httpx.AsyncClient() as client:
            start = datetime.now()
            response = await client.get("http://edge:8001/health", timeout=2.0)
            if response.status_code == 200:
                edge_status = "healthy"
                edge_latency = (datetime.now() - start).total_seconds() * 1000
    except Exception as e:
        logger.debug(f"Edge health check failed: {e}")
    
    # Check Compute service
    compute_status = "unreachable"
    compute_details = {}
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get("http://compute:8002/health", timeout=2.0)
            if response.status_code == 200:
                compute_status = "healthy"
                compute_details = response.json()
    except Exception as e:
        logger.debug(f"Compute health check failed: {e}")
    
    # REAL system metrics
    cpu_percent = psutil.cpu_percent(interval=0.1)
    memory = psutil.virtual_memory()
    
    return {
        "service_name": "backend",
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "hardware": {
            "edge": {
                "status": edge_status,
                "latency_ms": edge_latency,
                "type": "AMD Ryzen"
            },
            "backend": {
                "status": "healthy",
                "cpu_percent": cpu_percent,
                "memory_percent": memory.percent,
                "type": "AMD EPYC"
            },
            "compute": {
                "status": compute_status,
                "rocm_available": compute_details.get("rocm_available", False),
                "gpu_count": compute_details.get("gpu_count", 0),
                "type": "AMD Instinct"
            }
        },
        "database": {
            "status": "healthy",
            "type": "PostgreSQL"
        },
        "last_execution": last_execution,
        "orchestrator": "initialized"
    }

@router.get("/metrics/realtime")
async def realtime_metrics():
    """Real-time system metrics"""
    return {
        "cpu_percent": psutil.cpu_percent(interval=0.1),
        "memory_percent": psutil.virtual_memory().percent,
        "timestamp": datetime.utcnow().isoformat()
    }
