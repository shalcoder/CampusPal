# 🧠 AI Orchestration Flow (LangGraph)

Skill-Sync uses an advanced Agentic Workflow via LangGraph. Instead of a single massive LLM prompt (which is prone to hallucination and math errors), the system breaks the logic down into deterministic, testable nodes.

## Workflow Steps Outlined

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
        native language coaching.
        Explains exact trade-offs.
    end note

    ExplanationAgent --> [*]: Return JSON Payload to UI
```

### Step Details

1. **Step 1: Context Processing & Ingestion**
   - The LangGraph State Machine receives the validated JSON payload from the user.
   - It parses Time Constraints (Max Weekly Hours), Budget Constraints (Cost USD), Current Skills, Target Role, and Learning Style (Visual, Kinesthetic, etc.).

2. **Step 2: Candidate Discovery (Vector Search)**
   - The pipeline queries the PostgreSQL (pgvector) database or mock data layer.
   - Fetches RAW Educational Candidates (Courses, Projects, Workshops, Documentation) that roughly match the target skills.

3. **Step 3: Optimization Vector Space (Filter & Math Layer)**
   - _This step bypasses LLMs entirely and uses pure PyTorch tensor math._
   - **Filter 1**: Drop all candidates where Cost > User Budget.
   - **Filter 2**: Drop all candidates where Time Commitment > User Max Weekly Hours.
   - **Math Kernel**: Calculates the final "Skill ROI" matrix. It weighs the candidate's difficulty against the user's current proficiency, and calculates how much bang-for-buck the user gets.
   - Returns a ranked list of the absolute best mathematical matches.

4. **Step 4: Diversity Agent (Llama 3.1)**
   - Receives the Top N Ranked Candidates.
   - The Llama 3 LLM checks the list for formatting repetition (e.g., "Are these all just passive video courses?").
   - If the student is stuck in a "Tutorial Bubble", the LLM Agent forces the inclusion of hands-on Github Projects or Interactive Workshops to ensure learning format diversity.

5. **Step 5: Explanation Agent (Llama 3.1)**
   - Receives the Diversified List.
   - Looks at the user's Learning Style and overarching career goal.
   - Generates a bespoke, native language coaching explanation (e.g., generating explanations in Hindi, English, or Spanish).
   - It explicitly explains trade-offs (e.g., "This course is free and highly rated, but requires 3 hours more per week than you preferred. However, because you are a Visual learner, the video structure is perfect for you.")
   - Formats the final, stringified JSON payload.

6. **Step 6: Output**
   - Returns the complete Payload to the React UI for rendering as highly detailed Decision Cards.
