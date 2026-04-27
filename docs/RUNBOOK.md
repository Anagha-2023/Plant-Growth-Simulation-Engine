# Runbook — FieldSense Lite

## How Does the Simulation Actually Work?

### The Rule System

The simulation engine uses a **JSON-driven rule system** defined in `backend/config/rules.json`. Rules are NOT hardcoded in the UI or backend logic.

**Rule Structure:**
```json
{
  "id": "drought-stress",
  "name": "Drought Stress",
  "conditions": { "water": "low", "sunlight": "high" },
  "effects": { "health": -15, "stress": 20, "growth": -3 },
  "probability": 1.0,
  "description": "Intense sunlight with insufficient water causes dehydration."
}
```

**How matching works:**
- Each rule has **conditions** (e.g., `{ water: "low", sunlight: "high" }`)
- A rule matches if **ALL** its conditions are satisfied by the user's inputs
- Rules support **partial matching** — a rule with only `{ water: "low" }` matches any sunlight/humidity
- Multiple rules can match simultaneously; their effects are **aggregated**
- Each rule has a **probability** (0.0–1.0). It's rolled each day — stochastic effects add realism

### How Inputs Translate into Outputs Over Time

1. **User sets inputs**: Water, Sunlight, Humidity (each Low/Medium/High)
2. **User runs simulation for N days**
3. **Each day**, the engine:
   - Finds all rules whose conditions match the current inputs
   - Rolls probability for each matched rule
   - Aggregates effects: `Δgrowth`, `Δhealth`, `Δstress`
   - Tracks consecutive "optimal" days (positive growth + health, non-positive stress)
   - If streak ≥ 3 days → applies **1.5× growth multiplier**
   - If plant is highly stressed and stress drops → applies **recovery bonus** (+5 health)
   - Applies natural stress decay (−1 per day)
   - Clamps all values to 0–100
   - Determines growth status (Seedling → Sprouting → Vegetative → Flowering → Fruiting)
   - Determines health label (Dead → Critical → Wilting → Fair → Healthy → Thriving)
   - If health reaches 0 → plant dies ☠️
4. **Full history** is returned with day-by-day snapshots

### Plant States

| Growth Range | Status |
|-------------|--------|
| 0–14 | 🌱 Seedling |
| 15–34 | 🌿 Sprouting |
| 35–54 | 🪴 Vegetative |
| 55–79 | 🌸 Flowering |
| 80–100 | 🍎 Fruiting |

| Health Range | Label |
|-------------|-------|
| 0 | Dead |
| 1–9 | Critical |
| 10–24 | Wilting |
| 25–49 | Fair |
| 50–69 | Healthy |
| 70–89 | Thriving |
| 90–100 | Thriving |

---

## How Do We Extend This System?

### Adding a New Variable

1. **Edit `backend/config/rules.json`** — add to the `variables` array:
   ```json
   {
     "name": "soilType",
     "label": "Soil Type",
     "options": ["sandy", "loamy", "clay"],
     "default": "loamy"
   }
   ```
2. **Add rules** that reference the new variable:
   ```json
   {
     "id": "sandy-drought",
     "name": "Sandy Soil Drought",
     "conditions": { "soilType": "sandy", "water": "low" },
     "effects": { "health": -10, "stress": 15, "growth": -4 },
     "probability": 1.0,
     "description": "Sandy soil drains water quickly, worsening drought."
   }
   ```
3. **That's it.** The frontend automatically renders the new input controls from the `variables` config. The backend's `RuleProcessor` automatically processes the new conditions.

### Adding a New Rule

Add a new object to the `rules` array in `rules.json`:
```json
{
  "id": "your-rule-id",
  "name": "Display Name",
  "conditions": { "variable": "value" },
  "effects": { "health": 0, "stress": 0, "growth": 0 },
  "probability": 1.0,
  "description": "What this rule does"
}
```

### Modifying Status Thresholds

Edit the `statusThresholds` or `healthStatuses` arrays in `rules.json` to change when plants transition between growth stages or health labels.

### Modifying Bonus Mechanics

Edit the `bonuses` object in `rules.json`:
- `consecutiveOptimalDays.threshold` — days needed before growth multiplier kicks in
- `consecutiveOptimalDays.growthMultiplier` — the multiplier value
- `recoveryBonus.stressThreshold` — stress level above which recovery bonus applies

---

## What Are the Limitations?

### Current Limitations

1. **In-memory state**: Simulation state lives in server memory. Restarting the server resets everything. In production, state should persist to a database.

2. **Single session**: The engine maintains one global simulation. Multiple users would share/overwrite state. Fix: add session/user IDs.

3. **Fixed input levels**: Inputs are categorical (Low/Medium/High) rather than continuous numeric values. Continuous inputs would allow more nuanced simulations.

4. **No inter-variable interactions in the model**: Rules only check exact matches. A more advanced engine could use mathematical functions (e.g., growth = f(water, sun, humidity)).

5. **No seasonal/weather cycles**: All inputs are static per simulation run. Real agriculture has dynamic changing conditions.

6. **No persistent database**: Results are ephemeral. Adding MongoDB/PostgreSQL would enable history tracking across sessions.

### What Would I Improve With More Time?

- **WebSocket support** for real-time step-by-step animation
- **Multiple crop types** with different rule sets
- **Machine-learning model** trained on real agricultural data
- **User accounts** with saved simulations
- **Weather API integration** for realistic condition inputs
- **Docker containerization** for easy deployment
- **Comprehensive unit + integration test suite**
- **CI/CD pipeline** for automated testing and deployment

---

## Setup & Development

### Environment Requirements
- Node.js v18+
- npm v9+

### Running in Development

```bash
# Terminal 1 — Backend
cd backend
npm install
npm start          # Runs on :5000

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev        # Runs on :5173 with API proxy to :5000
```

### Production Build
```bash
cd frontend
npm run build      # Output in frontend/dist/
```

Serve `frontend/dist/` with any static file server, and point API requests to the backend.
