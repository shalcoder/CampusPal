# Campus Pal - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                               │
│                  React 18 + TypeScript                        │
│                  Tailwind + Framer Motion                     │
│                    (Decision Card UI)                         │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (AMD EPYC)                          │
│                    FastAPI Gateway                            │
│                         │                                     │
│          ┌──────────────┴──────────────┐                     │
│          ▼                               ▼                     │
│   Multi-Agent Orchestrator         MCP Tool Server            │
│      (LangGraph)                                              │
│                                                               │
│   8 Specialized Agents:                                       │
│   • UserContext                                               │
│   • ConstraintGuardian                                        │
│   • EnvironmentSensing ────────┐                             │
│   • CandidateDiscovery          │                             │
│   • Optimization ───────────────┼──────┐                     │
│   • Diversity                   │      │                      │
│   • Explanation                 │      │                      │
│   • PrivacyPolicy               │      │                      │
└─────────────────────────────────┼──────┼─────────────────────┘
                                  │      │
            ┌─────────────────────┘      └──────────────┐
            │                                           │
            ▼                                           ▼
┌───────────────────────┐              ┌───────────────────────┐
│  EDGE (AMD Ryzen)     │              │ COMPUTE (AMD Instinct)│
│   ONNX Runtime        │              │    ROCm 6.x          │
│   Vision Inference    │              │  PyTorch (ROCm)      │
│   • Queue Detection   │              │  • Multi-objective   │
│   • Occupancy         │              │    Optimization      │
│   • Sensor Fusion     │              │  • Ranking Models    │
└───────────────────────┘              └───────────────────────┘
            │                                           │
            └──────────────┬────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                 │
│                                                               │
│  PostgreSQL 15      Redis 7        ChromaDB      n8n         │
│  (Core Data)        (Cache)        (Vectors)    (Workflows)  │
└─────────────────────────────────────────────────────────────┘
```

## Agent Flow (LangGraph)

```
START
  │
  ▼
┌─────────────────┐
│ UserContext     │ ← Load user preferences & constraints
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ ConstraintGuard │ ← Validate & enforce hard rules
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ EnvSensing      │ ← Fetch real-time signals from Edge
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ CandidateDiscov │ ← Discover options (food/events/etc)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Optimization    │ ← Call Compute layer for ranking
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Diversity       │ ← Inject novelty, select top 3
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Explanation     │ ← Generate "Why this?"
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ PrivacyPolicy   │ ← Ensure data minimization
└────────┬────────┘
         │
         ▼
    RETURN DECISION
```

## AMD Hardware Mapping

| Component | AMD Hardware | Purpose | Stack |
|-----------|--------------|---------|-------|
| **Edge Layer** | Ryzen Embedded | Vision inference, sensor fusion | ONNX Runtime, OpenCV |
| **Backend Layer** | EPYC CPUs | Orchestration, MCP, workflows | FastAPI, LangGraph |
| **Compute Layer** | Instinct GPUs | AI optimization, ranking | ROCm 6.x, PyTorch |

## Data Flow

### Recommendation Request

```
User Action (Frontend)
  ↓
POST /recommend (Backend API)
  ↓
AgentOrchestrator.execute()
  ↓
┌─────────────────────────────────────┐
│ Agent Graph Execution (LangGraph)   │
│                                     │
│ 1. Load user data from PostgreSQL  │
│ 2. Validate constraints             │
│ 3. Call Edge: getQueueStatus()      │
│ 4. Call MCP: getMenuItems()         │
│ 5. Call Compute: rank()             │
│ 6. Select top option + alternatives │
│ 7. Generate explanation             │
│ 8. Apply privacy filters            │
└─────────────────────────────────────┘
  ↓
DecisionResponse → Frontend
  ↓
Render DecisionCard with:
  • Recommendation
  • "Why this?" explanation
  • Alternatives
  • Trade-offs
```

### Edge Signal Flow

```
Camera/Sensor (Ryzen Device)
  ↓
ONNX Model Inference
  ↓
Queue/Occupancy Detection
  ↓
POST /detect-queue (Edge Service)
  ↓
Save to PostgreSQL
  ↓
n8n Workflow Triggered
  ↓
Alert Backend if threshold exceeded
```

## MCP Tool Contract

All agents access external resources via MCP:

```python
# Agent NEVER calls APIs directly
# ❌ BAD:
response = requests.get("http://canteen/queue")

# ✅ GOOD:
response = mcp_server.get_queue_status(canteen_id="main")
```

## Separation of Concerns

### ❌ Violations (Not Allowed)
- Agents calling external APIs directly
- n8n performing AI reasoning
- Frontend directly querying database
- Business logic in Edge layer

### ✅ Correct Architecture
- **Agents** = Reasoning only
- **MCP** = External access contract
- **n8n** = Deterministic workflows
- **Backend** = Orchestration & APIs
- **Frontend** = UI & clarity
- **Edge** = Sensor processing
- **Compute** = Heavy AI workloads

## Security & Privacy

```
User Data
  ↓
[ConstraintGuardianAgent]
  ↓
Data Minimization
  ↓
[PrivacyPolicyAgent]
  ↓
PII Filtering
  ↓
Audit Log (PostgreSQL)
  ↓
GDPR Compliance
```

## Scalability

- **Edge**: Deploy at each physical location (Ryzen devices)
- **Backend**: Horizontal scaling with load balancer
- **Compute**: Add Instinct GPUs for parallel processing
- **Database**: Read replicas for scaling
- **Cache**: Redis cluster for distributed caching

## Technology Choices

### Why LangGraph?
- Explicit agent coordination
- Debuggable state transitions
- Built-in tracing

### Why MCP?
- Type-safe tool access
- Versioning & logging
- Prevents agents from bypassing contracts

### Why n8n?
- No-code workflows
- Visual debugging
- External integrations

### Why ROCm?
- AMD Instinct GPU support
- Open-source
- No CUDA vendor lock-in

---

**Architecture Version**: 1.0.0  
**Last Updated**: 2026-01-13
