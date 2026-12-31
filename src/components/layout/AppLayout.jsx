import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import Loader from '../UI/Loader';
import BoilingPreloader from '../UI/BoilingPreloader';

gsap.registerPlugin(ScrollTrigger);

const AppLayout = () => {
  const navigation = useNavigation();
  const { pathname, search } = useLocation();
  const lenisRef = useRef(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const routeKey = `${pathname}${search}`;
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.94,
      smoothWheel: true,
      touchMultiplier: 1.25,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Reset scroll cleanly via Lenis so page-turn transitions never fight scroll inertia
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const tRefresh = window.setTimeout(
      () => ScrollTrigger.refresh(),
      reducedMotion ? 160 : 720
    );
    return () => clearTimeout(tRefresh);
  }, [routeKey, reducedMotion]);

  const isHome = pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] lg:pl-[var(--rail-w)]">
      {!preloaderDone && (
        <BoilingPreloader onComplete={() => setPreloaderDone(true)} />
      )}
      <Navbar />

      <main
        className={`flex-1 w-full relative book-stage ${
          isHome ? '' : 'pt-[var(--topbar-h)] lg:pt-0'
        }`}
      >
        {navigation.state === 'loading' ? (
          <Loader />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={routeKey}
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0.28,
                      rotateY: 10,
                      x: '2.2%',
                      scale: 0.99,
                    }
              }
              animate={{
                opacity: 1,
                rotateY: 0,
                x: '0%',
                scale: 1,
              }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0.22,
                      rotateY: -14,
                      x: '-3%',
                      scale: 0.986,
                    }
              }
              transition={{
                duration: reducedMotion ? 0.01 : 0.62,
                ease: [0.19, 1, 0.22, 1],
              }}
              style={{ transformOrigin: 'left center' }}
              className="w-full will-change-transform transform-gpu"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Silky sweeping menu-book page leaf during route turns (hidden beneath initial preloader) */}
        {!reducedMotion && preloaderDone && (
          <motion.div
            key={`leaf-${routeKey}`}
            aria-hidden="true"
            initial={{ x: '105%', opacity: 0.94 }}
            animate={{ x: '-115%', opacity: 0.94 }}
            transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 right-0 lg:left-[var(--rail-w)] z-[95] flex will-change-transform transform-gpu"
          >
            <div className="w-[46%] h-full bg-gradient-to-r from-transparent via-[#292820]/14 to-[#292820]/22" />
            <div className="w-[54%] h-full bg-[var(--surface-paper)] border-l border-[var(--border-strong)] shadow-[-24px_0_48px_rgba(41,40,32,0.18)] paper-grain" />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;