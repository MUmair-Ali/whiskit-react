import { memo, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RecipeContext } from '../../services/RecipeContext';
import { heroCinemaFrames } from '../../services/editorialAssets';

const BUBBLES = [
  { cx: 68, cy: 138, r: 3.2, delay: '0s', dur: '2.1s' },
  { cx: 92, cy: 146, r: 2.4, delay: '0.5s', dur: '1.9s' },
  { cx: 118, cy: 142, r: 4.0, delay: '0.2s', dur: '2.5s' },
  { cx: 140, cy: 148, r: 2.6, delay: '0.8s', dur: '2.2s' },
  { cx: 162, cy: 140, r: 3.4, delay: '0.4s', dur: '2.0s' },
  { cx: 104, cy: 132, r: 2.1, delay: '1.1s', dur: '2.4s' },
  { cx: 152, cy: 135, r: 2.8, delay: '1.3s', dur: '1.85s' },
  { cx: 82, cy: 128, r: 2.0, delay: '0.9s', dur: '2.3s' },
];

const BoilingPreloader = memo(({ onComplete }) => {
  const { state } = useContext(RecipeContext);
  const { initialLoaded } = state;

  const [visible, setVisible] = useState(true);
  const [fillPct, setFillPct] = useState(14);
  const [heroReady, setHeroReady] = useState(false);
  const [domReady, setDomReady] = useState(
    () => typeof document !== 'undefined' && document.readyState === 'complete'
  );
  const finishedRef = useRef(false);

  // Preload first hero cinema poster so the hero renders cleanly the instant the curtain lifts
  useEffect(() => {
    const src = heroCinemaFrames[0]?.src;
    if (!src) {
      setHeroReady(true);
      return undefined;
    }
    const img = new Image();
    img.onload = () => setHeroReady(true);
    img.onerror = () => setHeroReady(true);
    img.src = src;
    return undefined;
  }, []);

  useEffect(() => {
    if (domReady) return undefined;
    const onLoad = () => setDomReady(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, [domReady]);

  // Respect reduced motion — finish immediately
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && !finishedRef.current) {
      finishedRef.current = true;
      setVisible(false);
      onComplete?.();
    }
  }, [onComplete]);

  // Progress reflects genuine loading milestones (DOM + Hero Poster + Recipe API)
  useEffect(() => {
    const score =
      (domReady ? 30 : 12) + (heroReady ? 35 : 0) + (initialLoaded ? 35 : 0);
    setFillPct((prev) => Math.max(prev, score));
  }, [domReady, heroReady, initialLoaded]);

  // Complete smoothly as soon as real signals resolve (or max safety cap so UI never hangs)
  useEffect(() => {
    const allReady = domReady && heroReady && initialLoaded;
    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setFillPct(100);
      window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 280);
    };

    if (allReady) {
      const t = window.setTimeout(finish, 260);
      return () => clearTimeout(t);
    }

    const fallback = window.setTimeout(finish, 1800);
    return () => clearTimeout(fallback);
  }, [domReady, heroReady, initialLoaded, onComplete]);

  // Map fillPct (0..100) to SVG Y position inside pot interior (y=154 bottom -> y=52 top)
  const waterY = 154 - (fillPct / 100) * 102;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Whiskit! digital cookbook"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.68, 0, 0.24, 1] }}
          className="fixed inset-0 z-[140] bg-[var(--bg)] paper-grain flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="relative flex flex-col items-center">
            {/* Cooking Vessel with Organic Boiling Water Fill & Dual-Layer Wordmark */}
            <svg
              viewBox="0 0 240 190"
              className="w-[min(320px,80vw)] h-auto overflow-visible"
              aria-hidden="true"
            >
              <defs>
                {/* Interior silhouette of the cooking vessel */}
                <clipPath id="whiskit-pot-interior">
                  <path d="M46 58 L194 58 L194 114 C194 142 170 156 120 156 C70 156 46 142 46 114 Z" />
                </clipPath>

                {/* Clip for the animated liquid level (GPU transform for silky 60fps motion) */}
                <clipPath id="whiskit-water-level">
                  <rect
                    x="36"
                    y="0"
                    width="168"
                    height="170"
                    style={{
                      transform: `translateY(${waterY}px)`,
                      transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </clipPath>

                <linearGradient id="whiskit-water-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6d8982" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#3c544f" stopOpacity="1" />
                </linearGradient>

                <linearGradient id="whiskit-heat-glow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a64f32" stopOpacity="0" />
                  <stop offset="50%" stopColor="#d9a65b" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#a64f32" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Delicate Rising Steam Wisps */}
              <g fill="none" stroke="#8d877b" strokeWidth="1.4" strokeLinecap="round">
                <path className="ed-steam-1" d="M88 42 C83 31, 93 22, 87 10" />
                <path className="ed-steam-2" d="M120 38 C114 26, 126 17, 119 4" />
                <path className="ed-steam-3" d="M152 42 C147 31, 157 22, 151 10" />
              </g>

              {/* Side Pot Handles */}
              <path
                d="M44 74 C26 74, 26 96, 44 96"
                fill="none"
                stroke="#292820"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M196 74 C214 74, 214 96, 196 96"
                fill="none"
                stroke="#292820"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Subtle Empty Pot Background */}
              <path
                d="M46 58 L194 58 L194 114 C194 142 170 156 120 156 C70 156 46 142 46 114 Z"
                fill="#eeeae0"
              />

              {/* Base Wordmark (Espresso Ink — visible above the waterline) */}
              <text
                x="120"
                y="112"
                textAnchor="middle"
                fill="#292820"
                fontFamily="Fraunces, Georgia, serif"
                fontSize="31"
                fontWeight="500"
                letterSpacing="-0.8"
              >
                Whiskit
                <tspan fill="#a64f32" fontStyle="italic">
                  !
                </tspan>
              </text>

              {/* Rising Boiling Water Layer clipped cleanly inside the pot */}
              <g clipPath="url(#whiskit-pot-interior)">
                <g
                  style={{
                    transform: `translateY(${waterY}px)`,
                    transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Back soft wave */}
                  <g className="whiskit-wave-b" opacity="0.65">
                    <path
                      d="M0 0 Q30 -8 60 0 T120 0 T180 0 T240 0 T300 0 T360 0 T420 0 T480 0 V140 H0 Z"
                      fill="#8da7a0"
                    />
                  </g>
                  {/* Front deep mineral water wave */}
                  <g className="whiskit-wave-a">
                    <path
                      d="M0 2 Q28 9 56 2 T112 2 T168 2 T224 2 T280 2 T336 2 T392 2 T448 2 V140 H0 Z"
                      fill="url(#whiskit-water-grad)"
                    />
                    <path
                      d="M0 2 Q28 9 56 2 T112 2 T168 2 T224 2 T280 2 T336 2 T392 2 T448 2"
                      fill="none"
                      stroke="#eaf0ed"
                      strokeWidth="1.5"
                      opacity="0.7"
                    />
                  </g>
                </g>

                {/* Restrained boiling bubbles rising at staggered depths */}
                {fillPct > 18 &&
                  BUBBLES.map((b, i) => (
                    <circle
                      key={i}
                      cx={b.cx}
                      cy={b.cy}
                      r={b.r}
                      fill="none"
                      stroke="#eaf0ed"
                      strokeWidth="1"
                      className="whiskit-bubble"
                      style={{
                        animationDelay: b.delay,
                        animationDuration: b.dur,
                      }}
                    />
                  ))}

                {/* Inverted Cream Wordmark revealed seamlessly wherever water covers */}
                <g clipPath="url(#whiskit-water-level)">
                  <text
                    x="120"
                    y="112"
                    textAnchor="middle"
                    fill="#faf8f3"
                    fontFamily="Fraunces, Georgia, serif"
                    fontSize="31"
                    fontWeight="500"
                    letterSpacing="-0.8"
                  >
                    Whiskit
                    <tspan fill="#f0c47a" fontStyle="italic">
                      !
                    </tspan>
                  </text>
                </g>
              </g>

              {/* Vessel Outline & Lip Rim */}
              <path
                d="M46 58 L194 58 L194 114 C194 142 170 156 120 156 C70 156 46 142 46 114 Z"
                fill="none"
                stroke="#292820"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <rect
                x="40"
                y="53"
                width="160"
                height="6"
                rx="3"
                fill="#faf8f3"
                stroke="#292820"
                strokeWidth="1.9"
              />

              {/* Subtle Warm Burner Heat Glow Underneath */}
              <rect x="64" y="168" width="112" height="2.4" rx="1.2" fill="url(#whiskit-heat-glow)" />
            </svg>

            <div className="mt-6 flex items-center gap-3 text-[0.875rem] text-[var(--ink-secondary)]">
              <span>Opening your cookbook</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="font-medium text-[var(--accent)] tabular-nums">
                {Math.round(fillPct)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default BoilingPreloader;
