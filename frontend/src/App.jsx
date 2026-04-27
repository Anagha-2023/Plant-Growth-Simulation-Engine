import React, { useState, useEffect, useCallback } from 'react';
import InputPanel from './components/InputPanel.jsx';
import SimulationControls from './components/SimulationControls.jsx';
import PlantVisualizer from './components/PlantVisualizer.jsx';
import GrowthChart from './components/GrowthChart.jsx';
import HealthTimeline from './components/HealthTimeline.jsx';
import StatsPanel from './components/StatsPanel.jsx';
import * as api from './api/simulationApi.js';
import './App.css';

export default function App() {
  const [config, setConfig] = useState(null);
  const [inputs, setInputs] = useState({ water: 'medium', sunlight: 'medium', humidity: 'medium' });
  const [currentState, setCurrentState] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasRun, setHasRun] = useState(false);

  // Load configuration (available variables + rules) on mount
  useEffect(() => {
    api.getConfig()
      .then((res) => {
        if (res.success) {
          setConfig(res.data);
          // Set default inputs from config
          const defaults = {};
          res.data.variables.forEach((v) => {
            defaults[v.name] = v.default || 'medium';
          });
          setInputs(defaults);
        }
      })
      .catch((err) => {
        console.error('Failed to load config:', err);
        setError('Failed to connect to the simulation server. Make sure the backend is running on port 5000.');
      });
  }, []);

  const handleInputChange = useCallback((name, value) => {
    setInputs((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleRun = useCallback(async (days) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.runSimulation(inputs, days);
      if (res.success) {
        setHistory(res.data.history);
        setCurrentState(res.data.finalState);
        setHasRun(true);
      }
    } catch (err) {
      setError('Simulation failed. Check if the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [inputs]);

  const handleStep = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.stepSimulation(inputs);
      if (res.success) {
        setHistory(res.data.history);
        setCurrentState(res.data.state);
        setHasRun(true);
      }
    } catch (err) {
      setError('Step failed. Check if the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [inputs]);

  const handleReset = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.resetSimulation();
      if (res.success) {
        setHistory(res.data.history);
        setCurrentState(res.data.state);
        setHasRun(false);
      }
    } catch (err) {
      setError('Reset failed.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="app" id="app-root">
      {/* Header */}
      <header className="app-header" id="app-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <span className="logo-icon">🌱</span>
              <div>
                <h1 className="logo-title">FieldSense Lite</h1>
                <p className="logo-sub">Interactive Plant Growth Simulator</p>
              </div>
            </div>
          </div>
          <div className="header-right">
            <span className="header-badge">v1.0</span>
            <span className="header-badge accent">Simulation Engine</span>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="error-banner" id="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)} className="error-dismiss">✕</button>
        </div>
      )}

      {/* Main Layout */}
      <main className="app-main">
        {/* Sidebar */}
        <aside className="sidebar" id="sidebar">
          <InputPanel
            variables={config?.variables || []}
            inputs={inputs}
            onInputChange={handleInputChange}
            disabled={loading}
          />
          <SimulationControls
            onRun={handleRun}
            onStep={handleStep}
            onReset={handleReset}
            loading={loading}
            plantAlive={currentState?.alive !== false}
          />

          {/* Rules Preview */}
          {config?.rules && (
            <div className="rules-preview" id="rules-preview">
              <h2 className="panel-title">
                <span className="panel-icon">📜</span>
                Active Rules
              </h2>
              <div className="rules-list">
                {config.rules.map((rule) => (
                  <div key={rule.id} className="rule-item">
                    <div className="rule-name">{rule.name}</div>
                    <div className="rule-desc">{rule.description}</div>
                    <div className="rule-conditions">
                      {Object.entries(rule.conditions).map(([k, v]) => (
                        <span key={k} className="rule-tag">{k}: {v}</span>
                      ))}
                      {rule.probability < 1 && (
                        <span className="rule-tag prob">{(rule.probability * 100).toFixed(0)}% chance</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <section className="content" id="main-content">
          {!hasRun && !loading && (
            <div className="welcome-hero" id="welcome-hero">
              <div className="welcome-inner">
                <span className="welcome-emoji">🌿</span>
                <h2>Welcome to FieldSense Lite</h2>
                <p>
                  Adjust the environmental conditions on the left, set your simulation days,
                  and click <strong>Run Simulation</strong> to watch your plant grow over time.
                </p>
                <div className="welcome-tips">
                  <div className="tip">💡 Try <strong>Medium Water + Medium Sunlight</strong> for optimal growth</div>
                  <div className="tip">🔥 Experiment with <strong>Low Water + High Sunlight</strong> to see drought stress</div>
                  <div className="tip">🍄 Watch out for <strong>High Water + Low Sunlight</strong> — root rot awaits!</div>
                </div>
              </div>
            </div>
          )}

          {(hasRun || loading) && (
            <div className="results-grid">
              <div className="results-top">
                <PlantVisualizer state={currentState} />
                <StatsPanel state={currentState} />
              </div>
              <GrowthChart history={history} />
              <HealthTimeline history={history} />
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer" id="app-footer">
        <p>FieldSense Lite — Built for Revin Krishi · Simulation Engine v1.0</p>
      </footer>
    </div>
  );
}
