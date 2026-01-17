"""
AMD Ryzen Edge Layer - Vision & Signal Processing
Target Hardware: AMD Ryzen Embedded / Ryzen APU
Stack: ONNX Runtime (CPU/ROCm EP) + OpenCV

Responsibilities:
- Vision inference (queue detection, crowd estimation)
- Sensor fusion
- Real-time signal processing
"""
import os
import sys
import logging
from typing import Optional, List
from datetime import datetime

import cv2
import numpy as np
import onnxruntime as ort
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Add parent directory to path for shared imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from shared.schemas import QueueSignal, OccupancySignal, HealthCheckResponse

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI
app = FastAPI(
    title="Campus Pal - Edge Layer",
    description="AMD Ryzen Edge AI Service",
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

# === ONNX RUNTIME SETUP ===
def get_onnx_providers():
    """Get available ONNX Runtime execution providers"""
    available_providers = ort.get_available_providers()
    logger.info(f"Available ONNX Runtime providers: {available_providers}")
    
    # Prefer ROCm, fallback to CPU
    if 'ROCMExecutionProvider' in available_providers:
        providers = ['ROCMExecutionProvider', 'CPUExecutionProvider']
        logger.info("Using ROCMExecutionProvider")
    else:
        providers = ['CPUExecutionProvider']
        logger.info("Using CPUExecutionProvider")
    
    return providers

ONNX_PROVIDERS = get_onnx_providers()


# === VISION INFERENCE ENGINE ===
class VisionInferenceEngine:
    """
    Vision inference using ONNX Runtime
    Handles queue detection, crowd estimation, occupancy
    """
    
    def __init__(self, providers: List[str]):
        self.providers = providers
        self.session = None
        logger.info("Vision Inference Engine initialized")
    
    def detect_queue(self, image: np.ndarray, location_id: str) -> QueueSignal:
        """
        Detect queue length and crowdedness from image
        
        Note: This is a mock implementation for demonstration.
        In production, this would use a trained ONNX model.
        """
        # Mock implementation - simulates queue detection
        height, width = image.shape[:2]
        
        # Simulate detection
        queue_length = np.random.randint(0, 20)
        estimated_wait_minutes = queue_length * 2
        crowdedness_level = min(10, queue_length // 2)
        confidence = 0.85 + np.random.random() * 0.1
        
        return QueueSignal(
            location_id=location_id,
            queue_length=queue_length,
            estimated_wait_minutes=estimated_wait_minutes,
            crowdedness_level=crowdedness_level,
            confidence=confidence,
            timestamp=datetime.utcnow()
        )
    
    def estimate_occupancy(self, image: np.ndarray, location_id: str, max_capacity: int) -> OccupancySignal:
        """
        Estimate current occupancy from image
        
        Note: This is a mock implementation for demonstration.
        In production, this would use a trained ONNX model.
        """
        # Mock implementation - simulates occupancy detection
        current_occupancy = np.random.randint(0, max_capacity)
        occupancy_percentage = (current_occupancy / max_capacity) * 100
        
        return OccupancySignal(
            location_id=location_id,
            current_occupancy=current_occupancy,
            max_capacity=max_capacity,
            occupancy_percentage=occupancy_percentage,
            timestamp=datetime.utcnow()
        )


# Initialize inference engine
inference_engine = VisionInferenceEngine(providers=ONNX_PROVIDERS)


# === REQUEST/RESPONSE MODELS ===
class QueueDetectionRequest(BaseModel):
    """Request for queue detection"""
    location_id: str
    # In production, this would include image data
    simulate: bool = True


class OccupancyRequest(BaseModel):
    """Request for occupancy estimation"""
    location_id: str
    max_capacity: int = 100
    simulate: bool = True


# === API ENDPOINTS ===
@app.get("/health", response_model=HealthCheckResponse)
async def health_check():
    """Health check endpoint"""
    return HealthCheckResponse(
        service_name="edge",
        status="healthy",
        version="1.0.0",
        timestamp=datetime.utcnow(),
        details={
            "onnx_providers": ONNX_PROVIDERS,
            "onnx_version": ort.__version__,
            "opencv_version": cv2.__version__,
        }
    )


@app.post("/detect-queue", response_model=QueueSignal)
async def detect_queue(request: QueueDetectionRequest):
    """
    Detect queue status from camera feed
    Uses ONNX Runtime for inference
    """
    try:
        logger.info(f"Queue detection request for location: {request.location_id}")
        
        # In production, this would process actual camera feed
        # For demo, we create a mock image
        mock_image = np.zeros((480, 640, 3), dtype=np.uint8)
        
        signal = inference_engine.detect_queue(
            image=mock_image,
            location_id=request.location_id
        )
        
        logger.info(f"Queue detected: {signal.queue_length} people, {signal.estimated_wait_minutes} min wait")
        
        return signal
    
    except Exception as e:
        logger.error(f"Error during queue detection: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/estimate-occupancy", response_model=OccupancySignal)
async def estimate_occupancy(request: OccupancyRequest):
    """
    Estimate occupancy from camera feed
    Uses ONNX Runtime for inference
    """
    try:
        logger.info(f"Occupancy estimation for location: {request.location_id}")
        
        # In production, this would process actual camera feed
        mock_image = np.zeros((480, 640, 3), dtype=np.uint8)
        
        signal = inference_engine.estimate_occupancy(
            image=mock_image,
            location_id=request.location_id,
            max_capacity=request.max_capacity
        )
        
        logger.info(f"Occupancy: {signal.current_occupancy}/{signal.max_capacity} ({signal.occupancy_percentage:.1f}%)")
        
        return signal
    
    except Exception as e:
        logger.error(f"Error during occupancy estimation: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "service": "Campus Pal Edge Layer",
        "target_hardware": "AMD Ryzen Embedded",
        "stack": "ONNX Runtime + OpenCV",
        "status": "operational",
        "providers": ONNX_PROVIDERS
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8001,
        log_level="info"
    )
