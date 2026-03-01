# Hackathon Idea Submission: Skill-Sync

**Theme Category:** Smart Education & AI Upskilling  
**Project Name:** Skill-Sync (AMD Cyber-Edition)

---

## 1. The Core Problem: The "Tutorial Bubble"

The internet has democratized education, but it has created a massive optimization problem: **The Paradox of Choice**.
When a student or developer wants to learn a new skill (e.g., "Advanced System Design"), they are bombarded with:

- 10+ identical Coursera courses.
- 500+ YouTube videos ranging from 1 minute to 10 hours.
- Dozens of expensive bootcamps pushing aggressive marketing.

Current "AI Counselors" are just raw LLM text generators that hallucinate links, ignore the user's actual budget, disregard how much time the user actually has in a week, and fail to filter by learning format (Visual vs. Kinesthetic).
This leads to high drop-out rates, wasted money, and the infamous "Tutorial Hell."

---

## 2. Our Unique Solution: Constraint-Driven Multi-Agent Orchestration

**Skill-Sync is not an LLM wrapper.** It is a deterministic, multi-agent recommendation engine disguised as a hardcore Cyberpunk "Compute Node Selector."

**How it uniquely solves the problem:**

1. **Hard Mathematical Filtering First:** Before the AI ever "thinks", we use PyTorch-driven logic to instantly cull the dataset of 1,000+ courses. If the user's budget is $50, our engine physically removes any $100 course from the context window.
2. **LangGraph Multi-Agent Debate:** We use specialized sub-agents:
   - **Scout Agent:** Finds the raw data.
   - **Filter Agent:** Enforces the strict math (Budget, Time, Ratings).
   - **Format Agent:** Checks if the course matches the user's cognitive style (Visual vs. Auditory).
   - **Judge Agent:** Makes the final decision and writes the detailed "Explanation Telemetry" for _why_ it was selected.
3. **Transparent "Telemetry" Feedback:** Instead of just saying "Take this course," the UI acts as a system console, showing exactly the LLM weight vector, constraint satisfaction matrix, and any identified trade-offs.

---

## 3. How We Utilize & Supercharge AMD Hardware (The Winning Factor)

Our entire backend and frontend architecture is explicitly designed to harness the power of **AMD's comprehensive silicon ecosystem**, from the cloud to the edge:

### A. AMD Instinct™ MI-Series GPUs & ROCm™ (The Brain)

We leverage **AMD ROCm™ (Radeon Open Compute)** to run our local Small Language Models (SLMs - like Llama 3 8B via Ollama) and our PyTorch tensor math.

- **Why it's crucial:** Passing thousands of course parameters into a multi-agent setup requires immense parallel token generation. ROCm allows us to run these Llama models locally and securely without relying on rate-limited, expensive external APIs like OpenAI. Our PyTorch filtering mechanism utilizes the raw matrix multiplication power of the MI-series accelerators to calculate "Skill-ROI" vectors instantly.

### B. AMD EPYC™ Server Processors (The Spine)

Our Python FastAPI backend is heavily asynchronous. We use LangGraph for multi-agent workflows which creates massive concurrent node branching.

- **Why it's crucial:** High-core-count **AMD EPYC processors** are built exactly for this type of heavily multi-threaded, concurrent I/O task. While the GPUs handle the token generation, the EPYC CPUs manage the multi-agent graph state routing, the vector database queries, and the telemetry logging concurrently without blocking the event loop.

### C. AMD Ryzen™ AI (The Edge / Client)

Our hardcore React frontend is highly interactive. We are actively designing the client-side architecture to offload dynamic UI rendering and future telemetry features (like webcam "Focus Tracking" during study sessions) directly to the user's **AMD Ryzen AI NPU**.

- **Why it's crucial:** By pushing edge compute to the NPU, we ensure the "Cyber UI" runs at a flawless 60FPS while keeping the student's laptop battery life intact during long study sessions.

---

## 4. Market Impact & Feasibility

**Impact:**

- **Financial:** Saves students hundreds of dollars by mathematically preventing them from buying redundant or overpriced material.
- **Temporal:** Saves hours of "searching" by instantly providing the highest-ROI learning path.
- **Mental Health:** Reduces the overwhelm and anxiety of the "Tutorial Bubble."

**Feasibility:**

- The solution is fully scoped and built using established open-source stacks (React, FastAPI, LangGraph, PyTorch).
- By leveraging **AMD ROCm / Local LLMs**, our operational costs scale horizontally and remain pennies on the dollar compared to relying on proprietary closed-source AI APIs.
- The unique "Cyberpunk / Telemetry" UI targets Gen-Z developers and tech enthusiasts, creating an immediate, viral brand identity that stands out from generic "friendly blue" EdTech corporate shells.

---

## Conclusion

Skill-Sync fundamentally shifts EdTech from a "Search" problem to a "Deterministic Optimization" problem. By mathematically enforcing user constraints, orchestrating intelligent multi-agent debate, and powering the entire stack via **AMD EPYC + Instinct + ROCm**, we don't just recommend a course; we compute the optimal path to success.
