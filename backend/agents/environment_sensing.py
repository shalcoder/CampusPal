"""
EnvironmentSensing Agent
Consumes real-time signals from Edge layer (queue, crowd, availability)
Supports mocked + real inputs
"""
import logging
from typing import Dict, Any
import httpx

logger = logging.getLogger(__name__)


class EnvironmentSensingAgent:
    """
    EnvironmentSensing Agent
    Consumes real-time signals (queue, crowd, availability)
    Supports mocked + real inputs
    """
    
    def __init__(self):
        self.edge_url = "http://edge:8001"
    
    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Retrieve real-time signals from Edge"""
        logger.info("Fetching real-time signals from Edge layer...")
        
        edge_signals = {}
        
        try:
            # Call Edge layer for queue/occupancy signals
            # For demo, we'll call simulated endpoints
            async with httpx.AsyncClient() as client:
                # Queue detection (example location)
                try:
                    queue_response = await client.post(
                        f"{self.edge_url}/detect-queue",
                        json={"location_id": "canteen_main", "simulate": True},
                        timeout=5.0
                    )
                    if queue_response.status_code == 200:
                        edge_signals["queue"] = queue_response.json()
                        logger.info(f"Queue signal retrieved: {edge_signals['queue']['queue_length']} people")
                except Exception as e:
                    logger.warning(f"Could not fetch queue signal: {e}")
                
                # Occupancy estimation
                try:
                    occupancy_response = await client.post(
                        f"{self.edge_url}/estimate-occupancy",
                        json={"location_id": "canteen_main", "max_capacity": 100, "simulate": True},
                        timeout=5.0
                    )
                    if occupancy_response.status_code == 200:
                        edge_signals["occupancy"] = occupancy_response.json()
                        logger.info(f"Occupancy signal retrieved: {edge_signals['occupancy']['occupancy_percentage']:.1f}%")
                except Exception as e:
                    logger.warning(f"Could not fetch occupancy signal: {e}")
        
        except Exception as e:
            logger.error(f"Error communicating with Edge layer: {e}")
        
        return {
            "edge_signals": edge_signals
        }
