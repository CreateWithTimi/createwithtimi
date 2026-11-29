import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motionCapabilities } from '../../content/motion.js';

export default function CapabilityLab() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [progress, setProgress] = useState(65);
  const [triggerCount, setTriggerCount] = useState(1);

  const selectedCapability = motionCapabilities[selectedIndex];

  const handleSelectCapability = (index) => {
    const next = motionCapabilities[index];
    setSelectedIndex(index);
    if (next?.preset) {
      setIsActive(next.preset.active);
      setProgress(next.preset.progress);
    }
  };

  const handleTrigger = () => {
    setIsActive(true);
    setProgress(100);
    setTriggerCount((count) => count + 1);
  };

  const stateLabel =
    progress >= 95 && isActive
      ? 'confirmed'
      : isActive
        ? 'in_transition'
        : 'idle_ready';

  const cardX = 56 + (progress / 100) * 164;
  const cardTilt = isActive && progress > 5 && progress < 95 ? -6 : 0;
  const targetScale = isActive && progress > 50 ? 1.05 : 1;

  return (
    <section
      id="motion-capabilities"
      className="site-section--loose"
      aria-labelledby="motion-capabilities-title"
    >
      <div className="container-wide">
        <div className="motion-section-head">
          <div>
            <p className="text-label section-kicker">02 / Under the hood</p>
            <h2 id="motion-capabilities-title">
              How motion connects
              <br />
              to real product code.
            </h2>
          </div>
          <p className="motion-note">
            Toggle the React controls to see how State Machine inputs and View Model values drive
            visual state.
          </p>
        </div>

        <div className="capability-lab">
          <div
            className="capability-lab__list"
            role="tablist"
            aria-label="Interactive motion capabilities"
          >
            {motionCapabilities.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className="capability-lab__item"
                  onClick={() => handleSelectCapability(index)}
                >
                  <span className="text-label section-kicker">{item.number}</span>
                  <span className="capability-lab__item-title">{item.title}</span>
                  <span className="capability-lab__item-desc">{item.body}</span>
                </button>
              );
            })}
          </div>

          <div className="capability-lab__stage" role="tabpanel" aria-label={selectedCapability.title}>
            <div className="capability-lab__stage-head">
              <span className="text-label">
                {selectedCapability.number} / {selectedCapability.title}
              </span>
              <span className="lab-pill">
                <span className="signal-dot" aria-hidden="true" />
                {stateLabel}
              </span>
            </div>

            <div className="capability-lab__canvas">
              <svg
                viewBox="0 0 380 170"
                width="380"
                height="170"
                role="img"
                aria-label={`Interactive binding diagram in ${stateLabel} state at ${progress}% progress`}
              >
                {/* Track Path */}
                <line
                  x1="64"
                  y1="88"
                  x2="296"
                  y2="88"
                  stroke="rgba(16,16,14,0.18)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <line
                  x1="64"
                  y1="88"
                  x2={cardX}
                  y2="88"
                  stroke={isActive ? '#2d6a4f' : '#10100e'}
                  strokeWidth="2.5"
                />

                {/* Drop Target / Receiver */}
                <g
                  style={{
                    transformOrigin: '296px 88px',
                    transform: `scale(${targetScale})`,
                    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect
                    x="252"
                    y="44"
                    width="88"
                    height="88"
                    rx="6"
                    fill={progress >= 95 && isActive ? '#10100e' : '#f4efe6'}
                    stroke={isActive ? '#2d6a4f' : 'rgba(16,16,14,0.4)'}
                    strokeWidth="2"
                    strokeDasharray={progress >= 95 && isActive ? 'none' : '5 4'}
                  />
                  <text
                    x="296"
                    y="84"
                    textAnchor="middle"
                    fill={progress >= 95 && isActive ? '#f4efe6' : '#10100e'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Archivo, sans-serif"
                  >
                    {progress >= 95 && isActive ? 'ACCEPTED' : 'TARGET'}
                  </text>
                  <text
                    x="296"
                    y="104"
                    textAnchor="middle"
                    fill={progress >= 95 && isActive ? '#f4efe6' : '#5c574e'}
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    bag: {triggerCount}
                  </text>
                </g>

                {/* Bound Interactive Object */}
                <g
                  style={{
                    transformOrigin: `${cardX}px 88px`,
                    transform: `rotate(${cardTilt}deg)`,
                    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect
                    x={cardX - 34}
                    y="54"
                    width="68"
                    height="68"
                    rx="6"
                    fill="#faf8f3"
                    stroke="#10100e"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx={cardX}
                    cy="80"
                    r="11"
                    fill={isActive ? '#b5651d' : '#10100e'}
                  />
                  <text
                    x={cardX}
                    y="108"
                    textAnchor="middle"
                    fill="#10100e"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {progress}%
                  </text>
                </g>
              </svg>
            </div>

            <div className="capability-lab__controls">
              <div className="capability-lab__control">
                <span className="text-label">Boolean Input</span>
                <button
                  type="button"
                  className="btn-secondary"
                  aria-pressed={isActive}
                  onClick={() => setIsActive((value) => !value)}
                >
                  isActive: {String(isActive)}
                </button>
              </div>

              <div className="capability-lab__control">
                <label className="text-label" htmlFor="lab-progress-slider">
                  Number Binding ({progress})
                </label>
                <input
                  id="lab-progress-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(event) => setProgress(Number(event.target.value))}
                />
              </div>

              <div className="capability-lab__control">
                <span className="text-label">Trigger Input</span>
                <button type="button" className="btn-primary" onClick={handleTrigger}>
                  Fire Commit →
                </button>
              </div>
            </div>

            <div className="capability-lab__telemetry">
              <span className="lab-telemetry">
                vm = &#123; isActive: <strong>{String(isActive)}</strong>, progress:{' '}
                <strong>{progress}</strong>, count: <strong>{triggerCount}</strong> &#125;
              </span>
              {selectedCapability.proofSlug ? (
                <Link
                  className="text-label"
                  to={`/motion/${selectedCapability.proofSlug}#implementation`}
                >
                  {selectedCapability.proofLabel} →
                </Link>
              ) : (
                <a className="text-label" href={selectedCapability.proofHref}>
                  {selectedCapability.proofLabel} ↓
                </a>
              )}
            </div>

            <span className="visually-hidden" role="status" aria-live="polite">
              View Model updated: state is {stateLabel}, progress {progress} percent, count{' '}
              {triggerCount}.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
