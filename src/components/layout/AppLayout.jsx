import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import Loader from '../UI/Loader';
import EditorialPreloader from '../UI/EditorialPreloader';

gsap.registerPlugin(ScrollTrigger);

const AppLayout = () => {
  const navigation = useNavigation();
  const { pathname, search } = useLocation();
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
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
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
    return () => clearTimeout(id);
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] lg:pl-[var(--rail-w)]">
      {!preloaderDone && (
        <EditorialPreloader onComplete={() => setPreloaderDone(true)} />
      )}
      <Navbar />

      <main className="flex-1 w-full pt-[var(--topbar-h)] lg:pt-0 relative">
        {navigation.state === 'loading' ? (
          <Loader />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${pathname}${search}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;