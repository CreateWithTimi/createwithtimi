import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import heroMascotFallback from '../../assets/motion/hero-mascot-fallback.svg';

const HeroMascotRiveCanvas = lazy(() => import('./HeroMascotRiveCanvas.jsx'));

const HERO_MODES = [
  {
    id: 'idle',
    index: 0,
    label: 'Idle',
    stateName: 'idle',
    caption: 'Calm breathing, natural blinking, and subtle head movement.',
  },
  {
    id: 'curious',
    index: 1,
    label: 'Curious',
    stateName: 'curious',
    caption: 'Pointer-aware eye tracking, slight head tilt, and asymmetric eyebrow lift.',
  },
  {
    id: 'playful',
    index: 2,
    label: 'Playful',
    stateName: 'playful',
    caption: 'Warmer open smile and light expressive bounce.',
  },
];

export default function HeroSpecimen() {
  // Default to Curious (mood = 1) so pointer tracking is immediately alive on load
  const [modeIndex, setModeIndex] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [isVisible, setIsVisible] = useState(true);
  const [riveStatus, setRiveStatus] = useState('loading');
  const [reactionCount, setReactionCount] = useState(0);

  const stageRef = useRef(null);
  const targetGazeRef = useRef({ x: 0, y: 0 });
  const gazeSyncRef = useRef(null);
  const gazeReadoutRef = useRef(null);
  const pointerDownRef = useRef(null);

  const activeMode = HERO_MODES[modeIndex];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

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
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const updateGaze = useCallback((nx, ny) => {
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    targetGazeRef.current = { x: clampedX, y: clampedY };

    if (stageRef.current) {
      stageRef.current.style.setProperty('--gx', `${50 + clampedX * 14}%`);
      stageRef.current.style.setProperty('--gy', `${44 + clampedY * 12}%`);
    }

    if (gazeSyncRef.current) {
      gazeSyncRef.current();
    } else if (gazeReadoutRef.current) {
      gazeReadoutRef.current.textContent = `[${clampedX.toFixed(1)}, ${clampedY.toFixed(1)}]`;
    }
  }, []);

  // Reset gaze gently when switching into Idle or reducedMotion
  useEffect(() => {
    if (reducedMotion || modeIndex === 0) {
      updateGaze(0, 0);
    }
  }, [reducedMotion, modeIndex, updateGaze]);

  // Ambient hero-wide pointer tracking in Curious mode (zero React re-renders)
  useEffect(() => {
    if (reducedMotion || !isVisible || modeIndex !== 1) {
      return undefined;
    }

    const handleWindowPointerMove = (event) => {
      if (event.pointerType === 'touch' || !stageRef.current) {
        return;
      }

      const rect = stageRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.44;
      const radiusX = Math.max(rect.width * 0.85, 280);
      const radiusY = Math.max(rect.height * 0.85, 240);

      updateGaze((event.clientX - cx) / radiusX, (event.clientY - cy) / radiusY);
    };

    const handleWindowPointerLeave = () => {
      updateGaze(0, 0);
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    document.addEventListener('mouseleave', handleWindowPointerLeave);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      document.removeEventListener('mouseleave', handleWindowPointerLeave);
    };
  }, [reducedMotion, isVisible, modeIndex, updateGaze]);

  const computeStageNormalizedGaze = (clientX, clientY, scale = 1) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) {
      return { x: 0, y: 0 };
    }
    const nx = (((clientX - rect.left) / rect.width) * 2 - 1) * scale;
    const ny = (((clientY - rect.top) / rect.height) * 2 - 1) * scale;
    return { x: nx, y: ny };
  };

  const handleStagePointerDown = (event) => {
    pointerDownRef.current = { x: event.clientX, y: event.clientY };

    if (!reducedMotion && event.pointerType === 'touch') {
      const { x, y } = computeStageNormalizedGaze(
        event.clientX,
        event.clientY,
        modeIndex === 1 ? 1 : 0.65,
      );
      updateGaze(x, y);
    }
  };

  const handleStagePointerMove = (event) => {
    if (reducedMotion || !isVisible) {
      return;
    }

    if (event.pointerType === 'touch') {
      const { x, y } = computeStageNormalizedGaze(
        event.clientX,
        event.clientY,
        modeIndex === 1 ? 1 : 0.65,
      );
      updateGaze(x, y);
      return;
    }

    // Playful mode follows pointer subtly when hovering directly over the mascot
    if (modeIndex === 2) {
      const { x, y } = computeStageNormalizedGaze(event.clientX, event.clientY, 0.45);
      updateGaze(x, y);
    }
  };

  const handleStagePointerLeave = (event) => {
    if (event.pointerType !== 'touch' && modeIndex === 2) {
      updateGaze(0, 0);
    }
  };

  const triggerReaction = useCallback(() => {
    setReactionCount((count) => count + 1);
  }, []);

  const handleStagePointerUp = (event) => {
    const start = pointerDownRef.current;
    pointerDownRef.current = null;
    if (!start) return;

    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved < 14) {
      triggerReaction();
    }
  };

  const handleStageKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      triggerReaction();
    }
  };

  const statusText = reducedMotion
    ? 'Reduced motion'
    : riveStatus === 'ready'
      ? 'Rive live'
      : riveStatus === 'failed'
        ? 'Static fallback'
        : 'Loading Rive…';

  return (
    <div
      className="hero-specimen"
      aria-label="Interactive Rive mascot showcase"
    >
      <div className="hero-specimen__bar">
        <span className="text-label">LAB / 00 · HeroMascot Rive</span>
        <span className="hero-specimen__status text-label">
          <span
            className={`signal-dot${
              activeMode.id === 'curious'
                ? ' signal-dot--warm'
                : activeMode.id === 'playful'
                  ? ''
                  : ' signal-dot--muted'
            }`}
            aria-hidden="true"
          />
          {statusText}
        </span>
      </div>

      <div
        ref={stageRef}
        className="hero-specimen__viewport hero-specimen__viewport--mascot"
        role="button"
        tabIndex={0}
        aria-label={`Interactive Rive character in ${activeMode.label} state. ${activeMode.caption} Activate to trigger a reaction.`}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={() => {
          pointerDownRef.current = null;
        }}
        onPointerLeave={handleStagePointerLeave}
        onKeyDown={handleStageKeyDown}
      >
        <span className="hero-specimen__mode-badge lab-pill">
          {activeMode.stateName}
        </span>

        <img
          src={heroMascotFallback}
          alt=""
          aria-hidden="true"
          width="1306"
          height="1394"
          decoding="async"
          className={`hero-specimen__fallback${
            riveStatus === 'ready' ? ' hero-specimen__fallback--hidden' : ''
          }`}
        />

        {riveStatus !== 'failed' ? (
          <Suspense fallback={null}>
            <HeroMascotRiveCanvas
              moodIndex={modeIndex}
              reducedMotion={reducedMotion}
              isVisible={isVisible}
              reactionToken={reactionCount}
              targetGazeRef={targetGazeRef}
              gazeSyncRef={gazeSyncRef}
              gazeReadoutRef={gazeReadoutRef}
              onStatusChange={setRiveStatus}
            />
          </Suspense>
        ) : null}

        <span className="hero-specimen__hint text-label">
          {reducedMotion ? 'Reduced motion active' : 'Move pointer · tap to react'}
        </span>
      </div>

      <div className="hero-specimen__controls">
        <div
          className="hero-specimen__modes"
          role="group"
          aria-label="Character mood controls"
        >
          {HERO_MODES.map((mode) => {
            const isSelected = mode.index === modeIndex;
            return (
              <button
                key={mode.id}
                type="button"
                className="hero-specimen__mode-btn"
                aria-pressed={isSelected}
                onClick={() => setModeIndex(mode.index)}
              >
                <span>0{mode.index + 1}</span>
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hero-specimen__telemetry-row">
          <span className="lab-telemetry">
            VM: <strong>HeroMascotVM</strong> · mood: <strong>{activeMode.stateName}</strong> ·
            gaze: <strong ref={gazeReadoutRef}>[0.0, 0.0]</strong>
          </span>
          <span className="lab-telemetry">
            reactions: <strong>{reactionCount}</strong>
          </span>
        </div>

        <span className="visually-hidden" role="status" aria-live="polite">
          Interactive Rive character set to {activeMode.label}. {activeMode.caption}
          {reactionCount > 0 ? ` Reaction triggered ${reactionCount} times.` : ''}
        </span>
      </div>
    </div>
  );
}
