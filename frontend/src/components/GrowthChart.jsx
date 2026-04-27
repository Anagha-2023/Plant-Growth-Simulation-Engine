import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Area, AreaChart
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: 'rgba(10, 15, 13, 0.95)',
      border: '1px solid rgba(34, 197, 94, 0.2)',
      borderRadius: '10px',
      padding: '12px 16px',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <p style={{ color: '#8ba898', fontSize: '0.8rem', margin: '0 0 8px' }}>Day {label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color, margin: '2px 0', fontSize: '0.85rem', fontWeight: 600 }}>
          {item.name}: {typeof item.value === 'number' ? item.value.toFixed(1) : item.value}
        </p>
      ))}
    </div>
  );
};

export default function GrowthChart({ history }) {
  if (!history || history.length < 2) {
    return (
      <div className="growth-chart empty" id="growth-chart">
        <h2 className="chart-title">
          <span>📈</span> Growth Progression
        </h2>
        <div className="chart-placeholder">
          <p>Run a simulation to see the growth chart</p>
        </div>
        <style>{chartStyles}</style>
      </div>
    );
  }

  return (
    <div className="growth-chart" id="growth-chart">
      <h2 className="chart-title">
        <span>📈</span> Growth Progression
      </h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={history} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="gradGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradHealth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradStress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.08)" />
            <XAxis
              dataKey="day"
              stroke="#5a7568"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'rgba(34,197,94,0.1)' }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#5a7568"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'rgba(34,197,94,0.1)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '0.8rem', paddingTop: '8px' }}
              iconType="circle"
              iconSize={8}
            />
            <Area
              type="monotone" dataKey="growth" name="Growth"
              stroke="#22c55e" strokeWidth={2.5} fill="url(#gradGrowth)"
              dot={false} activeDot={{ r: 4, strokeWidth: 2 }}
            />
            <Area
              type="monotone" dataKey="health" name="Health"
              stroke="#3b82f6" strokeWidth={2} fill="url(#gradHealth)"
              dot={false} activeDot={{ r: 4, strokeWidth: 2 }}
            />
            <Area
              type="monotone" dataKey="stress" name="Stress"
              stroke="#ef4444" strokeWidth={2} fill="url(#gradStress)"
              dot={false} activeDot={{ r: 4, strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <style>{chartStyles}</style>
    </div>
  );
}

const chartStyles = `
  .growth-chart {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 24px;
    backdrop-filter: blur(12px);
    animation: fadeInUp 0.5s ease;
  }
  .chart-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .chart-container {
    margin: 0 -8px;
  }
  .chart-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-muted);
    font-size: 0.9rem;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
  }
  .recharts-legend-item-text {
    color: var(--text-secondary) !important;
  }
`;
