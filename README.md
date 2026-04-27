# 🌱 FieldSense Lite — Interactive Plant Growth Simulation Engine

A full-stack, interactive simulation platform that models how a plant reacts to environmental inputs over time. Built for Revin Krishi as an evolution from a static rules engine to a dynamic, extensible simulation platform.

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ and **npm**

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
Server runs on `http://localhost:5000`

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
App opens at `http://localhost:5173`

### 3. Use the App
1. Adjust **Water**, **Sunlight**, and **Humidity** levels
2. Set the number of simulation **days** (1–90)
3. Click **▶ Run Simulation** to see the plant grow over time
4. Use **⏭ Step** to advance one day at a time
5. Click **🔄 Reset** to start over and experiment

## 📁 Project Structure

```
Full-Stack/
├── backend/                    # Node.js + Express API
│   ├── server.js               # Entry point
│   ├── config/rules.json       # JSON-driven simulation rules
│   ├── engine/
│   │   ├── SimulationEngine.js # Core time-step simulation loop
│   │   └── RuleProcessor.js    # Rule matching & effect evaluation
│   ├── models/PlantState.js    # Plant state model
│   └── routes/simulation.js    # REST API endpoints
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── App.jsx             # Main layout & state management
│   │   ├── api/simulationApi.js
│   │   └── components/
│   │       ├── InputPanel.jsx        # Environmental input controls
│   │       ├── SimulationControls.jsx # Run/Step/Reset buttons
│   │       ├── PlantVisualizer.jsx   # Animated SVG plant
│   │       ├── GrowthChart.jsx       # Recharts area chart
│   │       ├── StatsPanel.jsx        # Current metrics dashboard
│   │       └── HealthTimeline.jsx    # Day-by-day timeline
│   └── vite.config.js
├── docs/
│   ├── ARCHITECTURE.md         # Architecture diagrams
│   └── RUNBOOK.md              # Detailed documentation
└── README.md
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/simulation/run` | Run N-day simulation |
| `POST` | `/api/simulation/step` | Advance one day |
| `POST` | `/api/simulation/reset` | Reset to initial state |
| `GET` | `/api/simulation/config` | Get variables, rules, config |
| `GET` | `/api/simulation/state` | Get current state + history |

## 🧬 Key Features

- **JSON-Driven Rules**: All simulation rules in `config/rules.json` — no hardcoded logic
- **Probability Effects**: Rules can fire with probabilities (e.g., 40% fungal risk)
- **Cumulative Bonuses**: Consecutive optimal days trigger growth acceleration
- **Dynamic Plant Visualization**: SVG plant grows, blooms, wilts, and dies based on state
- **Real-time Charts**: Growth, health, and stress tracked over time with Recharts
- **Extensible Architecture**: Add new variables/rules by editing JSON — zero code changes

## 📖 Documentation

- [Architecture Diagram](docs/ARCHITECTURE.md) — System overview, data flow, engine internals
- [Runbook](docs/RUNBOOK.md) — How it works, how to extend, limitations

## License

MIT
