import { useEffect, useMemo, useRef } from 'react';
import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
  useRiveFile,
  useViewModelInstanceBoolean,
  useViewModelInstanceNumber,
  useViewModelInstanceTrigger,
} from '@rive-app/react-canvas';
import riveWasmUrl from '@rive-app/canvas/rive.wasm?url';

RuntimeLoader.setWasmUrl(riveWasmUrl);

export const HERO_MASCOT_RIV_SRC = '/rive/hero-mascot.riv';
export const HERO_MASCOT_ARTBOARD = 'HeroMascot';
export const HERO_MASCOT_STATE_MACHINE = 'HeroMascotSM';

function HeroMascotInnerCanvas({
  riveFile,
  moodIndex,
  reducedMotion,
  isVisible,
  reactionToken,
  targetGazeRef,
  gazeSyncRef,
  gazeReadoutRef,
  onReady,
}) {
  const layout = useMemo(
    () => new Layout({ fit: Fit.Contain, alignment: Alignment.BottomCenter }),
    [],
  );

  const options = useMemo(
    () => ({
      shouldUseIntersectionObserver: true,
      customDevicePixelRatio:
        typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
    }),
    [],
  );

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const params = useMemo(
    () => ({
      riveFile,
      artboard: HERO_MASCOT_ARTBOARD,
      stateMachines: HERO_MASCOT_STATE_MACHINE,
      autoBind: true,
      autoplay: true,
      layout,
      shouldDisableRiveListeners: true,
      onLoad: () => onReadyRef.current?.(),
    }),
    [riveFile, layout],
  );

  const { rive, RiveComponent } = useRive(params, options);
  const vmi = rive?.viewModelInstance ?? null;

  const { setValue: setMood } = useViewModelInstanceNumber('mood', vmi);
  const { setValue: setGazeX } = useViewModelInstanceNumber('gazeX', vmi);
  const { setValue: setGazeY } = useViewModelInstanceNumber('gazeY', vmi);
  const { trigger: fireClickTrigger } = useViewModelInstanceTrigger('clickTrigger', vmi);
  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);

  const currentGazeRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef(0);
  const lastFiredTokenRef = useRef(reactionToken);

  useEffect(() => {
    if (rive) {
      onReadyRef.current?.();
    }
  }, [rive]);

  // Sync reducedMotion boolean and pause/center gaze cleanly when active
  useEffect(() => {
    if (!vmi) return;
    setReducedMotion(reducedMotion);
    if (reducedMotion) {
      currentGazeRef.current = { x: 0, y: 0 };
      setGazeX(0);
      setGazeY(0);
      if (gazeReadoutRef?.current) {
        gazeReadoutRef.current.textContent = '[0.0, 0.0]';
      }
    }
  }, [vmi, reducedMotion, setReducedMotion, setGazeX, setGazeY, gazeReadoutRef]);

  // Sync primary mood (0 = Idle, 1 = Curious, 2 = Playful)
  useEffect(() => {
    if (!vmi) return;
    setMood(moodIndex);
  }, [vmi, moodIndex, setMood]);

  // Trigger one-shot ClickReaction when reactionToken increments
  useEffect(() => {
    if (!vmi) return;
    if (reactionToken === lastFiredTokenRef.current) return;
    lastFiredTokenRef.current = reactionToken;
    if (!reducedMotion) {
      fireClickTrigger();
    }
  }, [vmi, reactionToken, reducedMotion, fireClickTrigger]);

  // Pause Rive loop when hero is off-screen or tab is hidden
  useEffect(() => {
    if (!rive) return undefined;

    const syncPlayback = () => {
      const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
      if (!isVisible || hidden) {
        rive.pause();
      } else {
        rive.play();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [rive, isVisible]);

  // Zero-rerender rAF lerp loop writing gazeX/gazeY directly to ViewModel
  useEffect(() => {
    if (!vmi) return undefined;

    const tick = () => {
      rafIdRef.current = 0;

      if (reducedMotion || !isVisible) {
        return;
      }

      const target = targetGazeRef.current;
      const cur = currentGazeRef.current;
      const dx = target.x - cur.x;
      const dy = target.y - cur.y;

      if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
        cur.x = target.x;
        cur.y = target.y;
        setGazeX(cur.x);
        setGazeY(cur.y);
        if (gazeReadoutRef?.current) {
          gazeReadoutRef.current.textContent = `[${cur.x.toFixed(1)}, ${cur.y.toFixed(1)}]`;
        }
        return;
      }

      cur.x += dx * 0.16;
      cur.y += dy * 0.16;
      setGazeX(cur.x);
      setGazeY(cur.y);

      if (gazeReadoutRef?.current) {
        gazeReadoutRef.current.textContent = `[${cur.x.toFixed(1)}, ${cur.y.toFixed(1)}]`;
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!rafIdRef.current && !reducedMotion && isVisible) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    gazeSyncRef.current = kick;
    kick();

    return () => {
      if (gazeSyncRef.current === kick) {
        gazeSyncRef.current = null;
      }
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [vmi, reducedMotion, isVisible, targetGazeRef, gazeSyncRef, gazeReadoutRef, setGazeX, setGazeY]);

  return (
    <RiveComponent
      className="hero-specimen__rive-canvas"
      aria-hidden="true"
    />
  );
}

export default function HeroMascotRiveCanvas({
  moodIndex,
  reducedMotion,
  isVisible,
  reactionToken,
  targetGazeRef,
  gazeSyncRef,
  gazeReadoutRef,
  onStatusChange,
}) {
  const { riveFile, status } = useRiveFile({ src: HERO_MASCOT_RIV_SRC });

  const onStatusChangeRef = useRef(onStatusChange);
  onStatusChangeRef.current = onStatusChange;

  useEffect(() => {
    if (status === 'failed') {
      onStatusChangeRef.current?.('failed');
    }
  }, [status]);

  if (status !== 'success' || !riveFile) {
    return null;
  }

  return (
    <HeroMascotInnerCanvas
      riveFile={riveFile}
      moodIndex={moodIndex}
      reducedMotion={reducedMotion}
      isVisible={isVisible}
      reactionToken={reactionToken}
      targetGazeRef={targetGazeRef}
      gazeSyncRef={gazeSyncRef}
      gazeReadoutRef={gazeReadoutRef}
      onReady={() => onStatusChangeRef.current?.('ready')}
    />
  );
}
