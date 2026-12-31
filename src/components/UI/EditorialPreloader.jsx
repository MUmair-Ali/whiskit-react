import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EditorialPreloader = memo(({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const step1 = window.setTimeout(() => setProgress(58), 120);
    const step2 = window.setTimeout(() => setProgress(100), 520);
    const exit = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 960);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(exit);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] bg-[var(--bg)] flex flex-col items-center justify-center px-6 select-none"
        >
          {/* Minimalist stirring-inspired hairline ring */}
          <div className="relative w-14 h-14 mb-8 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-full h-full ed-stir-ring" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#e4e1d8"
                strokeWidth="1.5"
              />
              <path
                d="M32 6 A26 26 0 0 1 58 32"
                fill="none"
                stroke="#b85c38"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium tracking-[-0.03em] text-[var(--ink)] leading-none"
            >
              WhiskIt
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mt-3 text-[0.8125rem] tracking-[0.06em] uppercase text-[var(--ink-muted)]"
          >
            Editorial Cooking &amp; Global Recipes
          </motion.p>

          <div className="mt-10 w-[min(220px,60vw)] h-px bg-[var(--border)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-transform duration-500 ease-out origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default EditorialPreloader;
