import React from 'react';

export default function StatsPanel({ state }) {
  const { day = 0, growth = 10, health = 70, stress = 0, healthLabel = 'Healthy', alive = true, consecutiveOptimalDays = 0 } = state || {};

  const stats = [
    {
      label: 'Day',
      value: day,
      icon: '📅',
      color: '#8b5cf6',
    },
    {
      label: 'Growth',
      value: `${growth.toFixed(1)}%`,
      icon: '🌱',
      color: '#22c55e',
      bar: growth,
    },
    {
      label: 'Health',
      value: `${health.toFixed(1)}%`,
      icon: '❤️',
      color: health > 50 ? '#3b82f6' : health > 25 ? '#f59e0b' : '#ef4444',
      bar: health,
    },
    {
      label: 'Stress',
      value: `${stress.toFixed(1)}%`,
      icon: '⚡',
      color: stress < 30 ? '#22c55e' : stress < 60 ? '#f59e0b' : '#ef4444',
      bar: stress,
    },
  ];

  return (
    <div className="stats-panel" id="stats-panel">
      <h2 className="panel-title">
        <span className="panel-icon">📊</span>
        Current Stats
      </h2>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
            <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
            {stat.bar !== undefined && (
              <div className="stat-bar-bg">
                <div
                  className="stat-bar-fill"
                  style={{
                    width: `${stat.bar}%`,
                    background: stat.color,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="stat-footer">
        <span className="health-badge" style={{
          background: alive ? (health > 50 ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)') : 'rgba(239,68,68,0.12)',
          color: alive ? (health > 50 ? '#22c55e' : '#f59e0b') : '#ef4444',
        }}>
          {alive ? healthLabel : '💀 Dead'}
        </span>
        {consecutiveOptimalDays > 0 && alive && (
          <span className="streak-badge">
            🔥 {consecutiveOptimalDays} optimal day{consecutiveOptimalDays !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <style>{`
        .stats-panel {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 24px;
          backdrop-filter: blur(12px);
          animation: fadeInUp 0.35s ease;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }
        .stat-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 14px;
          transition: all var(--transition-base);
        }
        .stat-card:hover {
          border-color: var(--border-glow);
          transform: translateY(-1px);
        }
        .stat-header {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 6px;
        }
        .stat-icon { font-size: 0.9rem; }
        .stat-label {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .stat-value {
          font-size: 1.3rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }
        .stat-bar-bg {
          height: 4px;
          background: rgba(255,255,255,0.06);
          border-radius: 2px;
          overflow: hidden;
        }
        .stat-bar-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 0.6s ease;
        }
        .stat-footer {
          display: flex;
          gap: 8px;
          margin-top: 14px;
          flex-wrap: wrap;
        }
        .health-badge, .streak-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 600;
        }
        .streak-badge {
          background: rgba(245, 158, 11, 0.12);
          color: #f59e0b;
        }
      `}</style>
    </div>
  );
}
