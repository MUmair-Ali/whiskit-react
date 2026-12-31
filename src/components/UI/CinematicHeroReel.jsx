import { memo, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { heroCinemaFrames } from '../../services/editorialAssets';

// Full-bleed seamless culinary cinematography reel with lightweight ambient steam canvas
const CinematicHeroReel = memo(({ activeIndex, onChangeIndex, paused }) => {
  const canvasRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    heroCinemaFrames.forEach((frame) => {
      const img = new Image();
      img.src = frame.src;
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  // Auto-advance reel cleanly when unpaused and motion is allowed
  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      onChangeIndex((prev) => (prev + 1) % heroCinemaFrames.length);
    }, 6400);
    return () => clearInterval(timer);
  }, [paused, reducedMotion, onChangeIndex]);

  // Subtle ambient rising steam wisps & soft warm kitchen bokeh on lightweight canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 36 + (i % 5) * 26,
      speedY: 0.00022 + Math.random() * 0.00028,
      driftX: (Math.random() - 0.5) * 0.00018,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.028 + Math.random() * 0.032,
    }));

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const render = () => {
      if (!paused) {
        tick += 0.012;
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.y -= p.speedY;
          p.x += Math.sin(tick + p.phase) * 0.00012 + p.driftX;
          if (p.y < -0.25) {
            p.y = 1.15;
            p.x = Math.random();
          }
          if (p.x < -0.15) p.x = 1.15;
          if (p.x > 1.15) p.x = -0.15;

          const px = p.x * width;
          const py = p.y * height;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r);
          grad.addColorStop(0, `rgba(247, 238, 220, ${p.alpha})`);
          grad.addColorStop(1, 'rgba(247, 238, 220, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paused, reducedMotion]);

  const current = heroCinemaFrames[activeIndex] || heroCinemaFrames[0];

  return (
    <div className="hero-reel-layer absolute inset-0 overflow-hidden bg-[#1e1a15]">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 will-change-opacity"
        >
          <img
            src={current.src}
            alt={current.alt}
            className={`w-full h-full object-cover ${current.kbClass} ${
              paused || reducedMotion ? 'hero-reel-paused' : ''
            }`}
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Lightweight ambient rising steam canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Controlled warm dark scrim ensuring WCAG AA+ contrast for centered white headline */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(24,20,14,0.38) 0%, rgba(22,18,12,0.68) 100%), linear-gradient(180deg, rgba(20,17,12,0.52) 0%, rgba(20,17,12,0.28) 45%, rgba(18,15,10,0.78) 100%)',
        }}
        aria-hidden="true"
      />
    </div>
  );
});

export default CinematicHeroReel;
