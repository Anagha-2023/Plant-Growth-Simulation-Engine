import React from 'react';

const levelIcons = {
  water: { low: '💧', medium: '💦', high: '🌊' },
  sunlight: { low: '🌥️', medium: '⛅', high: '☀️' },
  humidity: { low: '🏜️', medium: '🌤️', high: '♨️' },
};

const levelColors = {
  low: '#ef4444',
  medium: '#f59e0b',
  high: '#22c55e',
};

export default function InputPanel({ variables, inputs, onInputChange, disabled }) {
  if (!variables || variables.length === 0) return null;

  return (
    <div className="input-panel" id="input-panel">
      <h2 className="panel-title">
        <span className="panel-icon">🌍</span>
        Environmental Inputs
      </h2>
      <p className="panel-subtitle">Adjust conditions to see how your plant responds</p>

      {variables.map((variable) => (
        <div key={variable.name} className="input-group">
          <label className="input-label">{variable.label}</label>
          <div className="input-options">
            {variable.options.map((option) => (
              <button
                key={option}
                id={`input-${variable.name}-${option}`}
                className={`input-button ${inputs[variable.name] === option ? 'active' : ''}`}
                style={inputs[variable.name] === option ? { 
                  '--btn-color': levelColors[option],
                  borderColor: levelColors[option],
                  background: `${levelColors[option]}18`,
                } : {}}
                onClick={() => onInputChange(variable.name, option)}
                disabled={disabled}
              >
                <span className="btn-icon">{levelIcons[variable.name]?.[option] || '📊'}</span>
                <span className="btn-text">{option.charAt(0).toUpperCase() + option.slice(1)}</span>
              </button>
            ))}
          </div>
        </div>
      ))}

      <style>{`
        .input-panel {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 24px;
          backdrop-filter: blur(12px);
          animation: fadeInUp 0.4s ease;
        }
        .panel-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .panel-icon { font-size: 1.3rem; }
        .panel-subtitle {
          color: var(--text-muted);
          font-size: 0.82rem;
          margin-bottom: 20px;
        }
        .input-group {
          margin-bottom: 18px;
        }
        .input-group:last-child {
          margin-bottom: 0;
        }
        .input-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 8px;
        }
        .input-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .input-button {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 10px 6px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-base);
          font-family: var(--font-family);
          font-size: 0.75rem;
          font-weight: 500;
        }
        .input-button:hover:not(:disabled) {
          border-color: var(--border-glow);
          background: var(--bg-card-hover);
          transform: translateY(-1px);
        }
        .input-button.active {
          color: var(--text-primary);
          font-weight: 600;
          transform: translateY(-1px);
          box-shadow: 0 2px 12px color-mix(in srgb, var(--btn-color, var(--accent-green)) 25%, transparent);
        }
        .input-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .btn-icon { font-size: 1.25rem; }
        .btn-text { text-transform: capitalize; }
      `}</style>
    </div>
  );
}
