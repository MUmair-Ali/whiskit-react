import { memo, useEffect, useRef, useState } from 'react';
import { createWhiskScene } from '../../three/createWhiskScene';

const WhiskCanvas = memo(({
  scrollProgressRef,
  pointerRef,
  explodeRef,
  orbitYawRef,
  finish = 'brass',
  className = '',
}) => {
  const mountRef = useRef(null);
  const controllerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ctrl = null;
    try {
      ctrl = createWhiskScene(container, {
        scrollProgressRef,
        pointerRef,
        explodeRef,
        orbitYawRef,
        reducedMotion: prefersReducedMotion,
        onContextLost: (lost) => setFallback(lost),
      });
      controllerRef.current = ctrl;
    } catch {
      setFallback(true);
    }

    return () => {
      controllerRef.current = null;
      if (ctrl) ctrl.dispose();
    };
  }, [scrollProgressRef, pointerRef, explodeRef, orbitYawRef]);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.setFinish(finish);
    }
  }, [finish]);

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div ref={mountRef} className="w-full h-full" />
      {fallback && (
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <svg
            viewBox="0 0 200 320"
            className="w-48 h-72 text-[#ff8c1a]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <rect x="90" y="16" width="20" height="96" rx="10" />
            <circle cx="100" cy="14" r="8" />
            <path d="M96 112 C40 165, 38 258, 100 282 C162 258, 160 165, 104 112" />
            <path d="M98 112 C62 170, 62 252, 100 282 C138 252, 138 170, 102 112" />
            <ellipse cx="100" cy="296" rx="74" ry="16" />
          </svg>
        </div>
      )}
    </div>
  );
});

export default WhiskCanvas;
