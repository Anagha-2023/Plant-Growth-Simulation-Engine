# Architecture — FieldSense Lite

## System Overview

```mermaid
graph TB
    subgraph Frontend["Frontend (React + Vite)"]
        UI["Interactive UI"]
        IP["InputPanel"]
        SC["SimulationControls"]
        PV["PlantVisualizer"]
        GC["GrowthChart"]
        SP["StatsPanel"]
        HT["HealthTimeline"]
        API_CLIENT["API Client"]

        UI --> IP
        UI --> SC
        UI --> PV
        UI --> GC
        UI --> SP
        UI --> HT
        UI --> API_CLIENT
    end

    subgraph Backend["Backend (Node.js + Express)"]
        SERVER["Express Server"]
        ROUTES["API Routes"]
        ENGINE["SimulationEngine"]
        RULES["RuleProcessor"]
        STATE["PlantState Model"]
        CONFIG["rules.json"]

        SERVER --> ROUTES
        ROUTES --> ENGINE
        ENGINE --> RULES
        ENGINE --> STATE
        RULES --> CONFIG
    end

    API_CLIENT -- "HTTP REST (JSON)" --> SERVER

    style Frontend fill:#0d1f17,stroke:#22c55e,stroke-width:2px,color:#e8f0ec
    style Backend fill:#1a0d0d,stroke:#3b82f6,stroke-width:2px,color:#e8f0ec
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Engine
    participant Rules
    participant Config

    User->>Frontend: Set inputs (water, sunlight, humidity)
    User->>Frontend: Click "Run Simulation" (N days)
    Frontend->>API: POST /api/simulation/run {inputs, days}
    API->>Engine: runSimulation(inputs, days)
    Engine->>Engine: reset() → initial PlantState

    loop Each Day (1 to N)
        Engine->>Rules: evaluate(inputs)
        Rules->>Config: Read rules.json
        Config-->>Rules: Matching rules + effects
        Rules-->>Engine: {effects, appliedRules}
        Engine->>Engine: Apply effects + bonuses
        Engine->>Engine: Clamp values (0-100)
        Engine->>Engine: Determine status labels
        Engine->>Engine: Store state in history[]
    end

    Engine-->>API: {history, finalState, totalDays}
    API-->>Frontend: JSON response
    Frontend->>Frontend: Update charts, plant, stats
    Frontend-->>User: Visualize growth progression
```

## Simulation Engine Internals

```mermaid
flowchart TD
    START["Start Day N"] --> EVAL["Evaluate rules against inputs"]
    EVAL --> MATCH{"Rules matched?"}
    MATCH -- Yes --> PROB["Roll probability for each rule"]
    MATCH -- No --> DEFAULT["Apply natural decay only"]
    PROB --> EFFECTS["Aggregate effects: Δhealth, Δstress, Δgrowth"]
    DEFAULT --> BONUS

    EFFECTS --> OPTIMAL{"Optimal conditions?"}
    OPTIMAL -- Yes --> INC["consecutiveOptimalDays++"]
    OPTIMAL -- No --> RESET_STREAK["consecutiveOptimalDays = 0"]

    INC --> BONUS{"Streak ≥ 3?"}
    RESET_STREAK --> BONUS

    BONUS -- Yes --> MULTIPLY["growth × 1.5 multiplier"]
    BONUS -- No --> APPLY

    MULTIPLY --> APPLY["Apply all deltas to PlantState"]
    APPLY --> CLAMP["Clamp growth, health, stress to 0-100"]
    CLAMP --> LABELS["Determine growth status + health label"]
    LABELS --> ALIVE{"health > 0?"}
    ALIVE -- No --> DEAD["Mark plant as Dead 💀"]
    ALIVE -- Yes --> RECORD["Record state in history"]
    DEAD --> RECORD
    RECORD --> END_DAY["End Day N"]
```

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + Vite | Interactive UI framework |
| Charting | Recharts | Area/Line charts for growth data |
| Plant Viz | SVG (custom) | Animated plant visualization |
| Backend | Node.js + Express | API server |
| Rule Engine | Custom (JSON-driven) | Extensible rule processing |
| Config | JSON file | rules.json — no-code rule management |
| Communication | REST API (JSON) | Frontend ↔ Backend |
