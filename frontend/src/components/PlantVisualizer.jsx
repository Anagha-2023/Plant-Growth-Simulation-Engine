import React from 'react';

/**
 * Animated SVG plant that grows/wilts based on the plant's current state.
 * Color transitions from brown (seedling) to green (healthy) to brown/gray (dying).
 */
export default function PlantVisualizer({ state }) {
  const { growth = 10, health = 70, stress = 0, status = '🌱 Seedling', alive = true } = state || {};

  // Plant height scales with growth (20px to 140px)
  const stemHeight = 20 + (growth / 100) * 120;
  // Leaf size scales with growth
  const leafScale = 0.3 + (growth / 100) * 0.7;
  // Health drives hue: 120 (green) to 40 (yellow) to 0 (brown/red)
  const hue = alive ? Math.max(0, (health / 100) * 120) : 30;
  const saturation = alive ? 50 + (health / 100) * 30 : 15;
  const lightness = alive ? 35 + (health / 100) * 15 : 25;
  const plantColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  const leafColor = `hsl(${hue}, ${saturation + 10}%, ${lightness + 10}%)`;

  // Flower appears at growth > 55
  const showFlower = growth > 55 && alive;
  // Fruit appears at growth > 80
  const showFruit = growth > 80 && alive;
  // Droop angle when stressed
  const droopAngle = alive ? Math.min(stress / 100 * 20, 20) : 35;
  // sway animation only when alive and not too stressed
  const shouldSway = alive && stress < 60;

  return (
    <div className="plant-viz" id="plant-visualizer">
      <div className="plant-stage">
        <svg viewBox="0 0 200 220" width="200" height="220" className={shouldSway ? 'swaying' : ''}>
          {/* Ground */}
          <ellipse cx="100" cy="200" rx="60" ry="12" fill="#3d2c1a" opacity="0.7" />
          <ellipse cx="100" cy="198" rx="50" ry="8" fill="#5c3d24" opacity="0.5" />

          {/* Stem */}
          <g transform={`rotate(${droopAngle}, 100, 200)`}>
            <line
              x1="100" y1="200" x2="100" y2={200 - stemHeight}
              stroke={plantColor}
              strokeWidth="4"
              strokeLinecap="round"
              style={{ transition: 'all 0.6s ease' }}
            />

            {/* Leaves - appear as plant grows */}
            {growth > 15 && (
              <g transform={`translate(100, ${200 - stemHeight * 0.4}) scale(${leafScale})`}
                 style={{ transition: 'all 0.6s ease' }}>
                <ellipse cx="-18" cy="-5" rx="18" ry="7" fill={leafColor}
                         transform="rotate(-30)" opacity="0.9" />
                <line x1="0" y1="0" x2="-28" y2="-12" stroke={plantColor}
                      strokeWidth="1.5" opacity="0.6" />
              </g>
            )}
            {growth > 25 && (
              <g transform={`translate(100, ${200 - stemHeight * 0.6}) scale(${leafScale})`}
                 style={{ transition: 'all 0.6s ease' }}>
                <ellipse cx="18" cy="-5" rx="18" ry="7" fill={leafColor}
                         transform="rotate(30)" opacity="0.9" />
                <line x1="0" y1="0" x2="28" y2="-12" stroke={plantColor}
                      strokeWidth="1.5" opacity="0.6" />
              </g>
            )}
            {growth > 40 && (
              <g transform={`translate(100, ${200 - stemHeight * 0.8}) scale(${leafScale})`}
                 style={{ transition: 'all 0.6s ease' }}>
                <ellipse cx="-20" cy="-3" rx="16" ry="6" fill={leafColor}
                         transform="rotate(-25)" opacity="0.85" />
              </g>
            )}

            {/* Flower */}
            {showFlower && (
              <g transform={`translate(100, ${200 - stemHeight - 10})`}
                 style={{ transition: 'all 0.6s ease' }}>
                <circle cx="0" cy="0" r={5 + leafScale * 4} fill="#f472b6" opacity="0.85" />
                <circle cx="-6" cy="-4" r={3 + leafScale * 3} fill="#fb7185" opacity="0.7" />
                <circle cx="6" cy="-4" r={3 + leafScale * 3} fill="#fb7185" opacity="0.7" />
                <circle cx="-4" cy="5" r={3 + leafScale * 3} fill="#fb7185" opacity="0.7" />
                <circle cx="4" cy="5" r={3 + leafScale * 3} fill="#fb7185" opacity="0.7" />
                <circle cx="0" cy="0" r={2 + leafScale * 2} fill="#fbbf24" />
              </g>
            )}

            {/* Fruit */}
            {showFruit && (
              <g transform={`translate(100, ${200 - stemHeight * 0.65})`}
                 style={{ transition: 'all 0.6s ease' }}>
                <circle cx="22" cy="2" r="7" fill="#ef4444" opacity="0.9" />
                <circle cx="22" cy="-2" r="2" fill="#16a34a" opacity="0.7" />
              </g>
            )}
          </g>

          {/* Dead X */}
          {!alive && (
            <g opacity="0.6">
              <text x="100" y="90" textAnchor="middle" fontSize="40" fill="#dc2626">💀</text>
            </g>
          )}
        </svg>
      </div>

      <div className="plant-status-label">{status}</div>

      <style>{`
        .plant-viz {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 24px;
          backdrop-filter: blur(12px);
          animation: fadeInUp 0.3s ease;
        }
        .plant-stage {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          min-height: 230px;
        }
        .plant-stage svg.swaying {
          animation: sway 3s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .plant-status-label {
          margin-top: 12px;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          text-align: center;
        }
      `}</style>
    </div>
  );
}
