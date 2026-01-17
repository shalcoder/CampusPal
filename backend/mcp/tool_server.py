"""
MCP (Model Context Protocol) Tool Server
Provides typed, versioned, logged tools for agents

MCP Rules:
- Agents must not call APIs directly
- All external access goes via MCP tools
- Tools must be: Typed, Versioned, Logged
"""
import logging
from typing import Dict, Any, List
from datetime import datetime
import httpx

logger = logging.getLogger(__name__)


class MCPToolServer:
    """
    MCP Tool Server
    Provides access to external resources via standardized tools
    """
    
    def __init__(self):
        self.version = "1.0.0"
        self.edge_url = "http://edge:8001"
        logger.info(f"MCP Tool Server initialized (v{self.version})")
    
    async def get_queue_status(self, canteen_id: str) -> Dict[str, Any]:
        """
        Get current queue status for a canteen
        
        Args:
            canteen_id: Identifier for the canteen
            
        Returns:
            Queue status data from edge layer
        """
        logger.info(f"MCP Tool: getQueueStatus({canteen_id})")
        
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.edge_url}/detect-queue",
                    json={"location_id": canteen_id, "simulate": True},
                    timeout=5.0
                )
                
                if response.status_code == 200:
                    data = response.json()
                    logger.info(f"Queue status retrieved: {data['queue_length']} people")
                    return {
                        "success": True,
                        "data": data,
                        "tool": "getQueueStatus",
                        "version": self.version,
                        "timestamp": datetime.utcnow().isoformat()
                    }
                else:
                    return {
                        "success": False,
                        "error": f"Edge service returned {response.status_code}",
                        "tool": "getQueueStatus",
                        "version": self.version
                    }
        
        except Exception as e:
            logger.error(f"Error in getQueueStatus: {e}")
            return {
                "success": False,
                "error": str(e),
                "tool": "getQueueStatus",
                "version": self.version
            }
    
    async def get_menu_items(self, filters: Dict[str, Any]) -> Dict[str, Any]:
        """
        Get menu items with filters
        
        Args:
            filters: Dietary restrictions, preferences, etc.
            
        Returns:
            List of menu items
        """
        logger.info(f"MCP Tool: getMenuItems({filters})")
        
        # Mock implementation
        # In production, this would query a menu database/API
        mock_items = [
            {
                "id": "item_1",
                "name": "Veggie Burger",
                "price": 8.99,
                "dietary": ["vegetarian"],
                "available": True
            },
            {
                "id": "item_2",
                "name": "Chicken Salad",
                "price": 10.99,
                "dietary": [],
                "available": True
            },
            {
                "id": "item_3",
                "name": "Vegan Bowl",
                "price": 11.99,
                "dietary": ["vegan", "gluten_free"],
                "available": True
            }
        ]
        
        # Apply filters
        filtered_items = mock_items
        if "dietary" in filters:
            dietary_filter = filters["dietary"]
            filtered_items = [
                item for item in mock_items
                if any(d in item["dietary"] for d in dietary_filter) or not item["dietary"]
            ]
        
        return {
            "success": True,
            "data": filtered_items,
            "tool": "getMenuItems",
            "version": self.version,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def get_events(self, time_window: Dict[str, str], interests: List[str]) -> Dict[str, Any]:
        """
        Get events based on time window and interests
        
        Args:
            time_window: Start and end times
            interests: User interests
            
        Returns:
            List of events
        """
        logger.info(f"MCP Tool: getEvents(time_window={time_window}, interests={interests})")
        
        # Mock implementation
        mock_events = [
            {
                "id": "event_1",
                "name": "Tech Talk",
                "time": "2026-01-14T18:00:00",
                "category": "tech",
                "location": "Auditorium A"
            },
            {
                "id": "event_2",
                "name": "Music Night",
                "time": "2026-01-15T20:00:00",
                "category": "music",
                "location": "Student Center"
            }
        ]
        
        # Filter by interests
        if interests:
            filtered_events = [
                e for e in mock_events
                if e["category"] in interests
            ]
        else:
            filtered_events = mock_events
        
        return {
            "success": True,
            "data": filtered_events,
            "tool": "getEvents",
            "version": self.version,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def validate_constraints(self, option: Dict[str, Any], constraints: Dict[str, Any]) -> Dict[str, Any]:
        """
        Validate if an option satisfies constraints
        
        Args:
            option: The option to validate
            constraints: User constraints
            
        Returns:
            Validation result
        """
        logger.info(f"MCP Tool: validateConstraints(option={option.get('id')})")
        
        violations = []
        
        if "max_budget" in constraints and "price" in option:
            if option["price"] > constraints["max_budget"]:
                violations.append(f"Price ${option['price']} exceeds budget ${constraints['max_budget']}")
        
        if "max_distance_km" in constraints and "distance_km" in option:
            if option["distance_km"] > constraints["max_distance_km"]:
                violations.append(f"Distance {option['distance_km']}km exceeds limit {constraints['max_distance_km']}km")
        
        is_valid = len(violations) == 0
        
        return {
            "success": True,
            "data": {
                "valid": is_valid,
                "violations": violations
            },
            "tool": "validateConstraints",
            "version": self.version,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def get_decision_trace(self, decision_id: str) -> Dict[str, Any]:
        """
        Get the full decision trace for explainability
        
        Args:
            decision_id: Decision identifier
            
        Returns:
            Complete decision trace
        """
        logger.info(f"MCP Tool: getDecisionTrace({decision_id})")
        
        # In production, this would query the database
        # For now, return a mock trace
        
        return {
            "success": True,
            "data": {
                "decision_id": decision_id,
                "trace": []
            },
            "tool": "getDecisionTrace",
            "version": self.version,
            "timestamp": datetime.utcnow().isoformat()
        }


# Global MCP server instance
mcp_server = MCPToolServer()
