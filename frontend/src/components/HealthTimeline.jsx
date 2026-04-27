import React, { useRef, useEffect } from 'react';

export default function HealthTimeline({ history }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    }
  }, [history]);

  if (!history || history.length < 2) {
    return (
      <div className="health-timeline" id="health-timeline">
        <h2 className="tl-title"><span>🕐</span> Day-by-Day Timeline</h2>
        <div className="tl-placeholder">Run a simulation to view the timeline</div>
        <style>{timelineStyles}</style>
      </div>
    );
  }

  // Skip day 0 (initial state)
  const days = history.slice(1);

  return (
    <div className="health-timeline" id="health-timeline">
      <h2 className="tl-title"><span>🕐</span> Day-by-Day Timeline</h2>
      <div className="tl-scroll" ref={containerRef}>
        <div className="tl-track">
          {days.map((entry, i) => {
            const healthColor = entry.health > 70 ? '#22c55e'
              : entry.health > 50 ? '#84cc16'
              : entry.health > 25 ? '#f59e0b'
              : '#ef4444';

            return (
              <div key={i} className="tl-card" style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="tl-day">Day {entry.day}</div>
                <div className="tl-indicators">
                  <div className="tl-metric">
                    <span className="tl-dot" style={{ background: '#22c55e' }} />
                    <span>{entry.growth.toFixed(0)}%</span>
                  </div>
                  <div className="tl-metric">
                    <span className="tl-dot" style={{ background: healthColor }} />
                    <span>{entry.health.toFixed(0)}%</span>
                  </div>
                </div>
                {entry.events && entry.events.length > 0 && (
                  <div className="tl-events">
                    {entry.events.map((ev, j) => (
                      <div key={j} className="tl-event">{ev}</div>
                    ))}
                  </div>
                )}
                <div className="tl-status">{entry.status}</div>
              </div>
            );
          })}
        </div>
      </div>
      <style>{timelineStyles}</style>
    </div>
  );
}

const timelineStyles = `
  .health-timeline {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 24px;
    backdrop-filter: blur(12px);
    animation: fadeInUp 0.6s ease;
  }
  .tl-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tl-placeholder {
    color: var(--text-muted);
    font-size: 0.9rem;
    text-align: center;
    padding: 40px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
  }
  .tl-scroll {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  .tl-track {
    display: flex;
    gap: 10px;
    min-width: min-content;
  }
  .tl-card {
    flex-shrink: 0;
    width: 120px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 12px;
    animation: fadeIn 0.3s ease backwards;
    transition: all var(--transition-base);
  }
  .tl-card:hover {
    border-color: var(--border-glow);
    transform: translateY(-2px);
  }
  .tl-day {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 8px;
  }
  .tl-indicators {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 8px;
  }
  .tl-metric {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-secondary);
  }
  .tl-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .tl-events {
    margin-bottom: 6px;
  }
  .tl-event {
    font-size: 0.68rem;
    color: var(--accent-amber);
    line-height: 1.4;
    word-break: break-word;
  }
  .tl-status {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-primary);
  }
`;
