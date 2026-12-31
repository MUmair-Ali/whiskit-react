import { useEffect, useState } from 'react';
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
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // Scroll to top & refresh ScrollTrigger cleanly on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    const tRefresh = window.setTimeout(
      () => ScrollTrigger.refresh(),
      reducedMotion ? 160 : 700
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
              key={`${pathname}${search}`}
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0.35,
                      rotateY: 11,
                      x: '2.5%',
                      scale: 0.988,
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
                      opacity: 0.25,
                      rotateY: -16,
                      x: '-3.5%',
                      scale: 0.984,
                    }
              }
              transition={{
                duration: reducedMotion ? 0.01 : 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'left center' }}
              className="w-full will-change-transform"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Sweeping translucent menu-book page leaf shadow during route turns */}
        {!reducedMotion && (
          <motion.div
            key={`leaf-${routeKey}`}
            aria-hidden="true"
            initial={{ x: '105%', opacity: 0.92 }}
            animate={{ x: '-115%', opacity: 0.92 }}
            transition={{ duration: 0.68, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 right-0 lg:left-[var(--rail-w)] z-[95] flex"
          >
            <div className="w-[46%] h-full bg-gradient-to-r from-transparent via-[#292820]/16 to-[#292820]/26" />
            <div className="w-[54%] h-full bg-[var(--surface-paper)] border-l border-[var(--border-strong)] shadow-[-24px_0_48px_rgba(41,40,32,0.2)] paper-grain" />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;