# Campus Pal™ (GOAT Version)

> **A Production-Grade, Real-Time, Multi-Agent AI System**

[![AMD Powered](https://img.shields.io/badge/AMD-Powered-red?style=for-the-badge&logo=amd)](https://www.amd.com)
[![ROCm](https://img.shields.io/badge/ROCm-6.x-orange?style=for-the-badge)](https://rocm.docs.amd.com)
[![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)](https://python.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)

## 🎯 Overview

Campus Pal is a **real-time, privacy-first AI assistant** that helps users make everyday decisions (food, events, travel, shopping) using:

- ✅ **Hard constraint enforcement** (budget, time, diet, accessibility)
- 🔄 **Real-world signal integration** (queues, availability, occupancy)
- 💡 **Explainable AI decisions** ("Why this?" transparency)
- 🚫 **No dark patterns** or infinite scrolling

## 🏗️ Architecture

```
Frontend (Web App / PWA)
        ↓
   API Gateway
        ↓
Multi-Agent Orchestrator (LangGraph)
        ↓
    MCP Tool Layer
        ↓
n8n Workflow Engine
        ↓
Edge Signals + Data Sources
        ↓
   Databases (Postgres/Redis/Chroma)
```

### **Hardware Targeting (AMD)**

| Layer | Hardware | Purpose |
|-------|----------|---------|
| **Edge** | AMD Ryzen Embedded | Vision inference (ONNX Runtime), sensor fusion |
| **Backend** | AMD EPYC CPUs | Orchestration, MCP tools, workflows |
| **Compute** | AMD Instinct GPUs | AI ranking, optimization (ROCm + PyTorch) |

## 🤖 Multi-Agent Society

Campus Pal implements **8 specialized agents**:

1. **UserContextAgent** - Loads user data
2. **ConstraintGuardianAgent** - Enforces hard rules
3. **EnvironmentSensingAgent** - Retrieves real-time signals from Edge
4. **CandidateDiscoveryAgent** - Discovers options
5. **OptimizationAgent** - Multi-objective ranking via Compute layer
6. **DiversityAgent** - Injects novelty, avoids filter bubbles
7. **ExplanationAgent** - Generates "Why this?" explanations
8. **PrivacyPolicyAgent** - Ensures data minimization

### Agent Flow (LangGraph)

```python
UserContext → ConstraintGuardian → EnvironmentSensing → 
CandidateDiscovery → Optimization → Diversity → 
Explanation → PrivacyPolicy → Response
```

## 🛠️ Tech Stack

### Backend & AI
- **Language**: Python 3.11
- **Framework**: FastAPI + Uvicorn
- **Agents**: LangGraph + LangChain
- **Validation**: Pydantic v2
- **AI Compute**: PyTorch (ROCm build), ROCm 6.x
- **Edge AI**: ONNX Runtime (ROCm/CPU)

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Design**: Glassmorphism, soft shadows, gradients

### Data Layer
- **Primary DB**: PostgreSQL 15
- **Cache**: Redis 7
- **Vector DB**: ChromaDB
- **Workflows**: n8n

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **GPU Runtime**: ROCm 6.x (AMD Instinct)
- **Edge Runtime**: ONNX Runtime

## 📦 Project Structure

```
campus_pal/
├── edge/                    # AMD Ryzen - ONNX Runtime
│   ├── main.py             # Edge service (FastAPI)
│   ├── export_model.py     # PyTorch → ONNX export
│   └── Dockerfile          # ONNX Runtime container
├── backend/                 # AMD EPYC - Orchestration
│   ├── main.py             # API Gateway
│   ├── agents/             # Multi-agent implementations
│   │   ├── orchestrator.py # LangGraph coordination
│   │   ├── user_context.py
│   │   ├── constraint_guardian.py
│   │   ├── environment_sensing.py
│   │   ├── candidate_discovery.py
│   │   ├── optimization_agent.py
│   │   ├── diversity_agent.py
│   │   ├── explanation_agent.py
│   │   └── privacy_policy.py
│   ├── mcp/                # MCP Tool Server
│   │   └── tool_server.py
│   ├── database/
│   │   └── db.py          # PostgreSQL async connection
│   └── Dockerfile          # Standard CPU container
├── compute/                 # AMD Instinct - AI Workloads
│   ├── inference_service.py # ROCm + PyTorch ranking
│   └── Dockerfile          # ROCm 6.x container (CRITICAL)
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── App.tsx         # Main application
│   │   ├── components/
│   │   │   └── DecisionCard.tsx # Core UI
│   │   └── services/
│   │       └── api.ts      # Backend integration
│   └── Dockerfile          # Nginx + Node build
├── shared/                  # Cross-layer schemas
│   └── schemas.py          # Pydantic models
├── database/
│   └── init.sql            # PostgreSQL schema
├── n8n/workflows/           # Deterministic workflows
│   ├── edge_signal_ingestion.json
│   └── feedback_processing.json
├── docker-compose.yml       # Full stack orchestration
├── .env.example            # Environment template
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- (Optional) AMD Instinct GPU with ROCm 6.x for full GPU acceleration
- (Optional) AMD Ryzen system for edge deployment

### 1. Clone & Setup

```bash
cd campus_pal
cp .env.example .env
# Edit .env as needed
```

### 2. Start Services

```bash
# Start all services
docker-compose up -d

# Check logs
docker-compose logs -f

# Check health
curl http://localhost:8000/health       # Backend
curl http://localhost:8001/health       # Edge
curl http://localhost:8002/health       # Compute (ROCm validation)
```

### 3. Access Applications

- **Frontend**: http://localhost:3000
- **Backend API Docs**: http://localhost:8000/docs
- **n8n Workflows**: http://localhost:5678 (admin/change_me)

## 🧪 Testing the System

### Get a Recommendation

```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "demo_user",
    "category": "food",
    "constraints": {
      "max_budget": 20,
      "max_time_minutes": 30,
      "max_distance_km": 5,
      "min_rating": 4.0
    }
  }'
```

### Validate ROCm (Compute Layer)

```bash
docker exec campus_pal_compute python -c "import torch; print(f'CUDA available: {torch.cuda.is_available()}'); print(f'Device: {torch.cuda.get_device_name(0) if torch.cuda.is_available() else \"CPU\"}')"
```

### Check Agent Trace

The response includes a full `agent_trace` showing the decision flow through all 8 agents.

## 🔍 Key Features

### 1. Real-Time Decision Flow

```
User opens app → Sees one decision card
      ↓
Frontend calls /recommend
      ↓
Orchestrator forms agent organization
      ↓
Agents call MCP tools
      ↓
MCP triggers n8n workflows
      ↓
Data returns → Constraints enforced
      ↓
Optimization selects best option
      ↓
Explanation generated
      ↓
Frontend renders: Recommendation + "Why this?" + Trade-offs
```

### 2. MCP (Model Context Protocol)

All external access is mediated through MCP tools:

- `getQueueStatus(canteen_id)` - Real-time queue detection
- `getMenuItems(filters)` - Filtered menu options
- `getEvents(time_window, interests)` - Event discovery
- `validateConstraints(option)` - Constraint checking

### 3. n8n Workflows

Deterministic workflows for:
- Edge signal ingestion (every 5 minutes)
- Feedback processing & retraining triggers
- Data validation & alerting

### 4. Explainable AI

Every recommendation includes:
- **Primary Reason**: Why this specific option
- **Constraint Satisfaction**: Which constraints were met
- **Trade-offs**: What compromises were made
- **Feature Contributions**: Score breakdown
- **Agent Trace**: Full decision log

## 🔒 Privacy & Compliance

- **Data Minimization**: Only essential data stored
- **Transparent Processing**: Full agent trace available
- **User Control**: Delete/export capabilities (PrivacyPolicyAgent)
- **No Dark Patterns**: Maximum 3 options shown, default to 1

## 🎨 UI/UX Principles

- **Decision-Card Driven**: One confident answer, not infinite scrolling
- **Calm & Fast**: Loading skeletons, smooth animations
- **Honest**: Clear trade-offs, no manipulation
- **Premium Design**: Glassmorphism, soft shadows, neutral palettes

## 📊 Database Schema

See `database/init.sql` for full schema:

- `users` - User accounts
- `user_preferences` - Dietary, interests, accessibility
- `user_constraints` - Budget, time, distance limits
- `decisions` - Recommendation history
- `explanations` - Decision traces
- `feedback` - User ratings
- `signals` - Edge sensor data
- `audit_log` - Compliance tracking

## 🔧 Development

### Backend (Local)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend (Local)

```bash
cd frontend
npm install
npm run dev
```

### Edge (Local)

```bash
cd edge
pip install -r requirements.txt
python main.py
```

### Compute (Local - CPU Mode)

```bash
cd compute
pip install -r requirements.txt
python inference_service.py
```

## 🐛 Troubleshooting

### ROCm Not Detected

If Compute layer shows `rocm_available: false`:
1. Ensure AMD Instinct GPU is present
2. Install ROCm 6.x on host
3. Uncomment device mappings in `docker-compose.yml`
4. Restart compute service

### Database Connection Failed

```bash
docker-compose logs postgres
# Check if postgres is healthy
docker-compose ps
```

### Frontend Can't Reach Backend

Check `VITE_BACKEND_URL` in frontend `.env` or use API proxy (`/api/*`).

## 📚 Documentation

- **Architecture Diagram**: See above
- **API Documentation**: http://localhost:8000/docs (auto-generated OpenAPI)
- **Agent Flow**: `backend/agents/orchestrator.py`
- **MCP Tools**: `backend/mcp/tool_server.py`

## 🏆 Production Deployment

This system is designed for:
1. **Series-A Startups** - Ready for scale
2. **Research Labs** - Full explainability
3. **Hackathon Demos** - Impressive tech stack

### Scaling Considerations

- **Edge**: Deploy on Ryzen devices at physical locations
- **Backend**: Horizontal scaling with load balancer
- **Compute**: Add multiple Instinct GPUs for parallel ranking
- **Database**: PostgreSQL replication for read scaling

## 📝 License

Campus Pal is built for demonstration purposes. Ensure compliance with all data protection regulations when deploying.

## 🙏 Acknowledgments

- **AMD**: Ryzen, EPYC, and Instinct hardware
- **ROCm**: Open-source GPU compute stack
- **LangGraph**: Multi-agent orchestration framework
- **n8n**: Workflow automation platform

---

**Built with ❤️ using AMD hardware and open-source technologies**

*Think systems, not features. Think trust, not engagement. Think clarity, not cleverness.*
