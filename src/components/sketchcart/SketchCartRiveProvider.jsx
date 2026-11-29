import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { RuntimeLoader, useRiveFile } from '@rive-app/react-canvas';
import riveWasmUrl from '@rive-app/canvas/rive.wasm?url';

RuntimeLoader.setWasmUrl(riveWasmUrl);

export const SKETCHCArt_RIV_SRC = '/rive/sketchcart.riv';

export const SKETCHCArt_VARIANTS = [
  { id: 'cream', index: 0, name: 'Cream', swatchHex: '#f1e7db', accentHex: '#e5884a' },
  { id: 'black', index: 1, name: 'Black', swatchHex: '#2c2c2e', accentHex: '#10100e' },
  { id: 'purple', index: 2, name: 'Purple', swatchHex: '#a77bd1', accentHex: '#7c4eb0' },
];

export const SKETCHCArt_PRICE = 129000;

export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}

const SketchCartRiveContext = createContext({
  riveFile: null,
  status: 'idle',
  reducedMotion: false,
});

export function SketchCartRiveProvider({ src = SKETCHCArt_RIV_SRC, children }) {
  const { riveFile, status } = useRiveFile({ src });
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(media.matches);
    handleChange();
    media.addEventListener?.('change', handleChange);
    return () => media.removeEventListener?.('change', handleChange);
  }, []);

  const value = useMemo(
    () => ({
      riveFile: status === 'success' ? riveFile : null,
      status,
      reducedMotion,
    }),
    [riveFile, status, reducedMotion],
  );

  return (
    <SketchCartRiveContext.Provider value={value}>
      {children}
    </SketchCartRiveContext.Provider>
  );
}

export function useSketchCartRive() {
  return useContext(SketchCartRiveContext);
}
