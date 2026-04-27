const express = require('express');
const cors = require('cors');
const path = require('path');
const SimulationEngine = require('./engine/SimulationEngine');
const simulationRoutes = require('./routes/simulation');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize simulation engine
const rulesPath = path.join(__dirname, 'config', 'rules.json');
const engine = new SimulationEngine(rulesPath);

// Routes
app.use('/api/simulation', simulationRoutes(engine));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🌱 FieldSense Lite — Simulation Engine`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/simulation\n`);
});
