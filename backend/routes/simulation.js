const express = require('express');
const router = express.Router();

/**
 * Simulation API Routes
 * Receives the SimulationEngine instance via app.locals
 */
module.exports = (engine) => {
  /**
   * POST /api/simulation/run
   * Run a full N-day simulation
   * Body: { inputs: { water, sunlight, humidity }, days: 10 }
   */
  router.post('/run', (req, res) => {
    try {
      const { inputs, days = 10 } = req.body;

      if (!inputs || typeof inputs !== 'object') {
        return res.status(400).json({ error: 'Missing or invalid "inputs" object.' });
      }

      const maxDays = Math.min(Math.max(1, parseInt(days) || 10), 365);
      const result = engine.runSimulation(inputs, maxDays);

      res.json({
        success: true,
        data: result,
      });
    } catch (err) {
      console.error('Simulation error:', err);
      res.status(500).json({ error: 'Simulation failed.', details: err.message });
    }
  });

  /**
   * POST /api/simulation/step
   * Run a single time step
   * Body: { inputs: { water, sunlight, humidity } }
   */
  router.post('/step', (req, res) => {
    try {
      const { inputs } = req.body;

      if (!inputs || typeof inputs !== 'object') {
        return res.status(400).json({ error: 'Missing or invalid "inputs" object.' });
      }

      const result = engine.step(inputs);

      res.json({
        success: true,
        data: {
          ...result,
          history: engine.history,
        },
      });
    } catch (err) {
      console.error('Step error:', err);
      res.status(500).json({ error: 'Step failed.', details: err.message });
    }
  });

  /**
   * POST /api/simulation/reset
   * Reset simulation to initial state
   */
  router.post('/reset', (req, res) => {
    try {
      const state = engine.reset();
      res.json({
        success: true,
        data: { state, history: engine.history },
      });
    } catch (err) {
      res.status(500).json({ error: 'Reset failed.', details: err.message });
    }
  });

  /**
   * GET /api/simulation/config
   * Get available variables, rules, and configuration
   */
  router.get('/config', (req, res) => {
    try {
      const config = engine.getConfig();
      res.json({ success: true, data: config });
    } catch (err) {
      res.status(500).json({ error: 'Failed to get config.', details: err.message });
    }
  });

  /**
   * GET /api/simulation/state
   * Get current simulation state and history
   */
  router.get('/state', (req, res) => {
    try {
      const state = engine.getState();
      res.json({ success: true, data: state });
    } catch (err) {
      res.status(500).json({ error: 'Failed to get state.', details: err.message });
    }
  });

  return router;
};
