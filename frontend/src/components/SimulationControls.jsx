import React, { useState } from 'react';

export default function SimulationControls({ onRun, onStep, onReset, loading, plantAlive }) {
  const [days, setDays] = useState(15);

  return (
    <div className="sim-controls" id="simulation-controls">
      <h2 className="panel-title">
        <span className="panel-icon">⚡</span>
        Simulation Controls
      </h2>

      <div className="days-input-wrapper">
        <label className="days-label">Simulation Days</label>
        <div className="days-row">
          <input
            id="days-input"
            type="range"
            min="1"
            max="90"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value))}
            className="days-slider"
            disabled={loading}
          />
          <span className="days-value">{days}</span>
        </div>
      </div>

      <div className="control-buttons">
        <button
          id="btn-run"
          className="ctrl-btn btn-run"
          onClick={() => onRun(days)}
          disabled={loading}
        >
          {loading ? (
            <span className="btn-loading">
              <span className="spinner" />
              Simulating...
            </span>
          ) : (
            <>▶ Run Simulation</>
          )}
        </button>

        <div className="secondary-btns">
          <button
            id="btn-step"
            className="ctrl-btn btn-step"
            onClick={onStep}
            disabled={loading || !plantAlive}
            title="Advance one day"
          >
            ⏭ Step
          </button>
          <button
            id="btn-reset"
            className="ctrl-btn btn-reset"
            onClick={onReset}
            disabled={loading}
            title="Reset simulation"
          >
            🔄 Reset
          </button>
        </div>
      </div>

      <style>{`
        .sim-controls {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 24px;
          backdrop-filter: blur(12px);
          animation: fadeInUp 0.5s ease;
        }
        .days-input-wrapper {
          margin: 16px 0 20px;
        }
        .days-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .days-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 8px;
        }
        .days-slider {
          flex: 1;
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 3px;
          background: var(--bg-secondary);
          outline: none;
        }
        .days-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent-green);
          cursor: pointer;
          box-shadow: var(--shadow-button);
          transition: transform var(--transition-fast);
        }
        .days-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }
        .days-value {
          min-width: 36px;
          text-align: center;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--accent-green);
        }
        .control-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ctrl-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 16px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          font-family: var(--font-family);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-base);
        }
        .ctrl-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none !important;
        }
        .btn-run {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: #fff;
          border-color: #22c55e;
          font-size: 1rem;
          padding: 14px;
        }
        .btn-run:hover:not(:disabled) {
          box-shadow: 0 4px 24px rgba(34, 197, 94, 0.35);
          transform: translateY(-2px);
        }
        .secondary-btns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .btn-step {
          background: var(--bg-secondary);
          color: var(--accent-amber);
          border-color: rgba(245, 158, 11, 0.2);
        }
        .btn-step:hover:not(:disabled) {
          background: rgba(245, 158, 11, 0.08);
          transform: translateY(-1px);
        }
        .btn-reset {
          background: var(--bg-secondary);
          color: var(--accent-blue);
          border-color: rgba(59, 130, 246, 0.2);
        }
        .btn-reset:hover:not(:disabled) {
          background: rgba(59, 130, 246, 0.08);
          transform: translateY(-1px);
        }
        .btn-loading {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
