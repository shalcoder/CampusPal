# 💻 Tech Stack Overview

Skill-Sync relies on a modern, high-performance web and AI stack. It was specifically architected to be modular, allowing different computational endpoints to take advantage of different tiers of AMD infrastructure.

## Frontend (Client / Browser Layer)

- **Core Framework**: React 18 + TypeScript (Provides strict static typing to ensure data shapes match the AI outputs perfectly).
- **Bundler & Tooling**: Vite (Chosen for ultra-fast Hot Module Replacement and highly optimized production builds).
- **Styling & CSS**: Tailwind CSS (Utility-first styling. We utilize custom vibrant token maps, dark modes, gradients, and glassmorphism to create a premium, "wow" aesthetic).
- **Animations**: Framer Motion (Used for dynamic UI state transitions and micro-interactions that make the app feel alive).
- **Routing**: React Router DOM (Client-side routing for the continuous single-page-app flow).
- **Iconography**: Lucide React.

## Backend (API & Orchestrator Layer)

- **Core Framework**: Python 3.10+ paired with FastAPI. FastAPI was chosen for its asynchronous, high-throughput capabilities which scale perfectly on multi-core AMD EPYC servers.
- **Schema Validation**: Pydantic V2. This is critical in AI applications; Pydantic enforces strict shapes on the `UserConstraints` so the AI cannot hallucinate bad JSON parameters.
- **Agent Orchestrator**: LangGraph. Used to create a deterministic State Machine that routes data between mathematical agents and generative LLM agents.
- **LLM Integration Logic**: LangChain (Used for standardizing prompt templates and output parsers).

## AI & Machine Learning (The Compute Layer)

- **Vector Math Engine**: PyTorch. Used for native multi-dimensional tensor sorting and dot-product similarity scoring.
- **Hardware Acceleration Backend**: **AMD ROCm (Radeon Open Compute)**. This is the backbone of the application's heavy lifting. It drives the PyTorch computation and matrix multiplications on Intuition MI300X/MI210 accelerators.
- **Local Generative Inference**: Ollama. Running Meta's Llama 3.1 (8B Parameters) quantized locally. This provides fast, entirely private text generation without sending student data to OpenAI.

## Infrastructure & Persistence

- **Containerization**: Docker & Docker Compose (Ensures the frontend, Python backend, and PostgreSQL DB all spin up reproducibly).
- **Database**: PostgreSQL with the `pgvector` extension. This allows the backend to perform semantic vector-similarity lookups of educational courses natively in the SQL database.
- **Production Environment**: A Cloud-Native Linux environment designed to run on top-tier **AMD EPYC Servers**.
