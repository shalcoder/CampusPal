# BODHI | बोधि • ஞானம் • జ్ఞానం • বোধি

**The Confusion-Aware, Multilingual AI Tutor**

**Powered by:** AMD Ryzen AI NPU • AMD Instinct™ MI300X + ROCm™ • AMD EPYC™  
**Project Name:** BODHI (Formerly Skill-Sync)

---

## 1. Executive Summary

Bodhi is a real-time, confusion-aware, multilingual AI tutor built on AMD's complete silicon stack. Rather than waiting for a student to fail an exam, Bodhi detects confusion the moment it happens natively on the device, and responds with a Socratic hint in the student's mother tongue.

**The "Tutorial Bubble" Problem:**
Current "AI Counselors" are just raw LLM text generators that hallucinate links, ignore a user's target constraints, and treat all education paths identically.
Bodhi uses **Constraint-Driven Multi-Agent Orchestration** to dynamically map the optimal educational path and proactively save students from failing.

---

## 2. System Design & Architecture 🏛️

Bodhi is a fully decentralized, horizontally scalable system heavily reliant on a heterogeneous AMD hardware stack to split workloads between traditional CPU routing, GPU vector math, and LLM generative inference.

### AMD Hardware Optimization

1. **AMD Ryzen AI NPU (The Edge):**
   Handles on-device cognitive load monitoring (<50ms behavioral analysis) without sending video to the cloud, ensuring 100% privacy and low battery usage.
2. **AMD EPYC™ (The Spine):**
   The FastAPI backend uses asynchronous I/O and LangGraph for multi-agent workflows. EPYC’s immense multi-core architecture manages concurrent node branching and high-throughput routing.
3. **AMD Instinct™ MI-Series GPUs & ROCm™ (The Brain):**
   Uses ROCm (Radeon Open Compute) to run our local Llama 3 models and parallel PyTorch tensor math, guaranteeing real-time Socratic hints and localized model execution.

<details open>
<summary><b>System Design Flowchart</b></summary>

```mermaid
graph TD
    subgraph Client ["Edge Layer (Student's Laptop)"]
        A[React 18 Frontend UI] --> B[Capture Constraints: Budget, Time, Style]
        A --> C[Ryzen AI NPU: Confusion Detection]
    end

    subgraph API ["API & Orchestration (AMD EPYC Server)"]
        D[FastAPI Edge Gateway]
        E[LangGraph State Machine Orchestrator]
    end

    subgraph AI ["AI Processing (AMD Instinct ROCm Compute)"]
        F[PyTorch Optimization Engine]
        G[Ollama LLM Instance - Llama 3.1 8B Instruct]
    end

    subgraph Data ["Data Persistence"]
        H[(SQLite / PostgreSQL)]
    end

    B -- REST API JSON --> D
    C -- Behavioral Telemetry --> D
    D --> E
    E -->|Matrix Multiply| F
    E -->|Generative Inference| G
    E -->|Vector Embeddings| H
    F -.-> H
```

</details>

---

## 3. Multi-Agent AI Orchestration (LangGraph) 🧠

Instead of a single massive LLM prompt (which is prone to hallucination), Bodhi breaks the logic down into deterministic, testable nodes using LangGraph.

### Agent Pipeline:

- **Observer Agent**: Checks inputs and constraints.
- **Diagnostician Agent**: Validates current capabilities and bottlenecks.
- **Linguist Agent**: Determines the user's native tongue and ensures culturally appropriate responses.
- **Socratic Agent (Optimization)**: Ranks paths and generates hints without giving away the direct answer.
- **Mastery Updater Agent**: Syncs the 3D Knowledge Constellation network.

<details open>
<summary><b>LangGraph Workflow Diagram</b></summary>

```mermaid
stateDiagram-v2
    [*] --> ContextProcessing: User Input (Constraints, Skills)

    ContextProcessing --> CandidateDiscovery: Fetch RAW Educational Candidates

    CandidateDiscovery --> OptimizationVectorSpace: Filter & Math Layer

    state OptimizationVectorSpace {
        [*] --> DropCandidatesOverBudget
        DropCandidatesOverBudget --> DropCandidatesOverTimeLimit
        DropCandidatesOverTimeLimit --> CalculateSkillROITensor
        CalculateSkillROITensor --> RankByMathematicalFit
    }

    OptimizationVectorSpace --> DiversityAgent: Top N Ranked Candidates

    note right of DiversityAgent
        Llama 3 checks if the list
        is too repetitive (e.g., all videos).
        Forces inclusion of active Projects.
    end note

    DiversityAgent --> ExplanationAgent: Diversified List

    note right of ExplanationAgent
        Generates bespoke,
        native language Socratic coaching.
        Explains exact trade-offs.
    end note

    ExplanationAgent --> [*]: Return JSON Payload to UI
```

</details>

---

## 4. Market Impact

- **Financial & Temporal**: Saves students hundreds of dollars and hours by mathematically preventing them from buying redundant material.
- **Mental Health**: Breaks the "Shame Barrier" natively. It detects confusion when students are too embarrassed to ask questions, instantly switching to a supportive, native-language tone.

---

**Tech Stack**: React 18, Tailwind CSS, Framer Motion, Python 3.10+, FastAPI, LangGraph, Ollama (Llama 3.1), PyTorch, SQLAlchemy.
