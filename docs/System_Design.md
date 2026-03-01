# 🏛️ System Design & Architecture

Skill-Sync is a fully decentralized, horizontally scalable system built using a microservices-oriented approach. It is heavily reliant on a heterogeneous hardware stack to split workloads between traditional CPU routing, GPU vector math, and LLM generative inference.

## Architecture Flow

```mermaid
graph TD
    subgraph Edge Layer (Client)
        A[React 18 Frontend UI] --> B[Capture Constraints: Budget, Time, Style]
        B --> C[Future: Ryzen AI / ONNX Focus Monitor]
    end

    subgraph API & Orchestration (AMD EPYC Server)
        D[FastAPI Edge Gateway]
        E[LangGraph State Machine]
    end

    subgraph AI Processing (AMD Instinct ROCm Compute)
        F[PyTorch Optimization Engine]
        G[Ollama LLM Instance - Llama 3.1 8B Instruct]
    end

    subgraph Data Persistence
        H[(PostgreSQL + pgvector)]
    end

    A -- REST API JSON --> D
    D --> E
    E -->|Matrix Multiply| F
    E -->|Generative Inference| G
    E -->|Vector Embeddings| H
    F -.-> H
```

## Core Components Detailed

1. **React Frontend (The Dashboard)**
   The client-facing dashboard where users input their constraints. It features a modern, fluid glassmorphic UI built with Vite and Tailwind CSS. It communicates asynchronously with the backend, displaying a loading state while the multi-step AI orchestrator runs.

2. **FastAPI Gateway**
   Acts as the traffic ingress controller. It defends against malformed requests using Pydantic validation before the AI layer is touched. Because FastAPI is asynchronous, it runs extremely well on multi-core AMD EPYC environments, yielding high concurrency.

3. **LangGraph Orchestrator**
   The "Brain" of the operation. Generative AI is often unpredictable, so instead of a single prompt, LangGraph maintains a strict state machine across multiple AI agents (Discovery -> Optimization -> Diversity -> Explanation). This guarantees the output is structured correctly every time.

4. **PyTorch Optimization Engine**
   Calculates the localized Skill-ROI by running optimized dot products over candidate vectors. Instead of relying on an LLM to "guess" the best courses, PyTorch uses hard math to filter out courses that exceed the user's budget or time limit, ranking the remainder by how closely their "Target Skills" match the user's goals.

5. **Local LLM Guidance**
   Runs Llama 3.1 8B locally via Ollama. It takes the mathematical output from PyTorch and translates it into a humanized, native-language explanation. It answers the question: "Why is this specific course the best for me?"
