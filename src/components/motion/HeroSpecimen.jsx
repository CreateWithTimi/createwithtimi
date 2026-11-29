import { useEffect, useRef, useState } from 'react';

// Signature Living Specimen for the Homepage Hero.
// Structured as a clean State Machine + View Model surface so a custom `.riv` rig
// (e.g., Pa Yanribo or a studio mascot) can bind directly to `mode` and `gaze` inputs later.

const HERO_MODES = [
  {
    id: 'idle',
    index: 0,
    label: 'Idle',
    stateName: 'rest_poise',
    caption: 'Calm editorial rest state — poised and attentive.',
    accent: '#2d6a4f',
  },
  {
    id: 'curious',
    index: 1,
    label: 'Curious',
    stateName: 'track_gaze',
    caption: 'Pointer-aware character gaze & responsive expression.',
    accent: '#b5651d',
  },
  {
    id: 'build',
    index: 2,
    label: 'Build',
    stateName: 'rig_inspect',
    caption: 'Live rig constraints, bezier handles & state machine nodes.',
    accent: '#10100e',
  },
];

export default function HeroSpecimen() {
  const [modeIndex, setModeIndex] = useState(1);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [pulseCount, setPulseCount] = useState(0);
  const stageRef = useRef(null);

  const activeMode = HERO_MODES[modeIndex];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event) => {
    if (reducedMotion || !isVisible || !stageRef.current) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    setGaze({
      x: Number(clampedX.toFixed(2)),
      y: Number(clampedY.toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setGaze({ x: 0, y: 0 });
  };

  const handleCanvasTap = () => {
    setModeIndex((current) => (current + 1) % HERO_MODES.length);
    setPulseCount((count) => count + 1);
  };

  const pupilX = reducedMotion ? 0 : gaze.x * (activeMode.id === 'idle' ? 3.5 : 7);
  const pupilY = reducedMotion ? 0 : gaze.y * (activeMode.id === 'idle' ? 2.5 : 5);
  const headShiftX = reducedMotion ? 0 : gaze.x * 6;
  const headShiftY = reducedMotion ? 0 : gaze.y * 4;
  const headRotate = reducedMotion
    ? 0
    : gaze.x * (activeMode.id === 'curious' ? 5 : 2.5);

  const bgX = `${50 + gaze.x * 16}%`;
  const bgY = `${45 + gaze.y * 14}%`;

  const eyeHeight =
    activeMode.id === 'curious' ? 17 : activeMode.id === 'build' ? 11 : 13;
  const browLift =
    activeMode.id === 'curious' ? -6 : activeMode.id === 'build' ? 2 : 0;
  const mouthPath =
    activeMode.id === 'curious'
      ? 'M 178 158 Q 200 174 222 158'
      : activeMode.id === 'build'
        ? 'M 182 162 L 218 162'
        : 'M 183 159 Q 200 168 217 159';

  return (
    <div
      className="hero-specimen"
      aria-label="Interactive State Machine Specimen"
    >
      <div className="hero-specimen__bar">
        <span className="text-label">LAB / 00 · Interactive Rig</span>
        <span className="hero-specimen__status text-label">
          <span
            className={`signal-dot${
              activeMode.id === 'curious'
                ? ' signal-dot--warm'
                : activeMode.id === 'build'
                  ? ' signal-dot--muted'
                  : ''
            }`}
            aria-hidden="true"
          />
          {reducedMotion ? 'Reduced motion' : 'State machine live'}
        </span>
      </div>

      <div
        ref={stageRef}
        className="hero-specimen__viewport"
        style={{ '--gx': bgX, '--gy': bgY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleCanvasTap}
      >
        <span className="hero-specimen__mode-badge lab-pill">
          {activeMode.stateName}
        </span>

        <svg
          className="hero-specimen__svg"
          viewBox="0 0 400 260"
          role="img"
          aria-label={`Interactive CWT character rig in ${activeMode.label} state. ${activeMode.caption}`}
        >
          {/* Rig Axis & Editorial Frame */}
          <line
            x1="44"
            y1="130"
            x2="356"
            y2="130"
            stroke="rgba(16,16,14,0.12)"
            strokeDasharray="3 4"
          />
          <line
            x1="200"
            y1="22"
            x2="200"
            y2="238"
            stroke="rgba(16,16,14,0.12)"
            strokeDasharray="3 4"
          />

          {/* Build Mode Rigging Geometry & Bezier Handles */}
          <g
            style={{
              opacity: activeMode.id === 'build' ? 1 : 0.22,
              transition: reducedMotion ? 'none' : 'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <rect
              x="122"
              y="46"
              width="156"
              height="168"
              rx="10"
              fill="none"
              stroke={activeMode.id === 'build' ? '#10100e' : 'rgba(16,16,14,0.28)'}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="64"
              y1="96"
              x2="122"
              y2="128"
              stroke="#b5651d"
              strokeWidth="1.25"
            />
            <line
              x1="278"
              y1="128"
              x2="336"
              y2="164"
              stroke="#2d6a4f"
              strokeWidth="1.25"
            />
            <circle cx="64" cy="96" r="4.5" fill="#faf8f3" stroke="#b5651d" strokeWidth="1.5" />
            <circle cx="336" cy="164" r="4.5" fill="#faf8f3" stroke="#2d6a4f" strokeWidth="1.5" />
            <rect x="118" y="42" width="8" height="8" fill="#faf8f3" stroke="#10100e" strokeWidth="1.2" />
            <rect x="274" y="42" width="8" height="8" fill="#faf8f3" stroke="#10100e" strokeWidth="1.2" />
            <rect x="118" y="210" width="8" height="8" fill="#faf8f3" stroke="#10100e" strokeWidth="1.2" />
            <rect x="274" y="210" width="8" height="8" fill="#faf8f3" stroke="#10100e" strokeWidth="1.2" />
          </g>

          {/* Character Rig Group */}
          <g
            style={{
              transformOrigin: '200px 130px',
              transform: `translate(${headShiftX}px, ${headShiftY}px) rotate(${headRotate}deg)`,
              transition: reducedMotion ? 'none' : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Soft Architectural Shadow */}
            <ellipse cx="200" cy="218" rx="54" ry="7" fill="rgba(16,16,14,0.09)" />

            {/* Collar / Shoulders */}
            <path
              d="M 150 202 C 154 182, 174 176, 200 176 C 226 176, 246 182, 250 202 Z"
              fill="#10100e"
            />

            {/* Ears / Rig Pivots */}
            <circle cx="136" cy="132" r="13" fill="#f4efe6" stroke="#10100e" strokeWidth="2.2" />
            <circle cx="264" cy="132" r="13" fill="#f4efe6" stroke="#10100e" strokeWidth="2.2" />

            {/* Head Silhouette */}
            <rect
              x="140"
              y="66"
              width="120"
              height="122"
              rx="42"
              fill="#f4efe6"
              stroke="#10100e"
              strokeWidth="2.4"
            />

            {/* Signature Cap / Crown Accent */}
            <path
              d="M 143 102 C 146 66, 172 54, 200 54 C 228 54, 254 66, 257 102 Z"
              fill="#10100e"
            />
            <path
              d="M 152 94 H 250"
              stroke={activeMode.accent}
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Eyebrows */}
            <g
              style={{
                transform: `translateY(${browLift}px)`,
                transition: reducedMotion ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <line
                x1="162"
                y1="112"
                x2="186"
                y2={activeMode.id === 'build' ? 115 : 112}
                stroke="#10100e"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="214"
                y1={activeMode.id === 'build' ? 115 : 112}
                x2="238"
                y2="112"
                stroke="#10100e"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Eyes + Gaze-Tracked Pupils */}
            <g>
              <rect
                x="164"
                y={132 - eyeHeight / 2}
                width="22"
                height={eyeHeight}
                rx="9"
                fill="#faf8f3"
                stroke="#10100e"
                strokeWidth="2"
              />
              <rect
                x="214"
                y={132 - eyeHeight / 2}
                width="22"
                height={eyeHeight}
                rx="9"
                fill="#faf8f3"
                stroke="#10100e"
                strokeWidth="2"
              />
              <circle cx={175 + pupilX} cy={132 + pupilY} r="4.5" fill="#10100e" />
              <circle cx={225 + pupilX} cy={132 + pupilY} r="4.5" fill="#10100e" />
              <circle cx={176.5 + pupilX} cy={130.5 + pupilY} r="1.4" fill="#faf8f3" />
              <circle cx={226.5 + pupilX} cy={130.5 + pupilY} r="1.4" fill="#faf8f3" />
            </g>

            {/* Expressive Mouth */}
            <path
              d={mouthPath}
              fill="none"
              stroke="#10100e"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>

          {/* Build Mode Keyframe Rail */}
          {activeMode.id === 'build' ? (
            <g aria-hidden="true">
              <line x1="96" y1="242" x2="304" y2="242" stroke="rgba(16,16,14,0.22)" strokeWidth="1.5" />
              <circle cx="136" cy="242" r="4" fill="#10100e" />
              <circle cx="200" cy="242" r="4" fill="#b5651d" />
              <circle cx="264" cy="242" r="4" fill="#2d6a4f" />
            </g>
          ) : null}
        </svg>

        <span className="hero-specimen__hint text-label section-kicker">
          {reducedMotion ? 'Select a state below' : 'Move pointer or tap stage'}
        </span>
      </div>

      <div className="hero-specimen__controls">
        <div
          className="hero-specimen__modes"
          role="group"
          aria-label="Specimen state machine modes"
        >
          {HERO_MODES.map((mode) => {
            const isSelected = mode.index === modeIndex;
            return (
              <button
                key={mode.id}
                type="button"
                className="hero-specimen__mode-btn"
                aria-pressed={isSelected}
                onClick={() => {
                  setModeIndex(mode.index);
                  setPulseCount((count) => count + 1);
                }}
              >
                <span>0{mode.index + 1}</span>
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hero-specimen__telemetry-row">
          <span className="lab-telemetry">
            SM: <strong>cwt_hero</strong> · mode: <strong>{activeMode.stateName}</strong> · gaze:{' '}
            <strong>
              [{gaze.x.toFixed(1)}, {gaze.y.toFixed(1)}]
            </strong>
          </span>
          <span className="lab-telemetry">
            triggers: <strong>{pulseCount}</strong>
          </span>
        </div>
        <span className="visually-hidden" role="status" aria-live="polite">
          Interactive specimen set to {activeMode.label} state. {activeMode.caption}
        </span>
      </div>
    </div>
  );
}
