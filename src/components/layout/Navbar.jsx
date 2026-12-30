import { memo, useContext, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import pages from '../../api/header.json';
import { RecipeContext } from '../../services/RecipeContext';

const Navbar = memo(() => {
  const { state, handleButtonToggle, setMenuOpen } = useContext(RecipeContext);
  const { show } = state;
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === '/';
  const useDarkSurface = isHome && !scrolled && !show;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, setMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (show) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [show, setMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        useDarkSurface
          ? 'bg-[#12100d]/92 text-[var(--stage-ink)] border-b border-transparent'
          : 'bg-[#faf7f2]/96 text-[var(--ink)] border-b border-[var(--hairline)]'
      }`}
    >
      <div className="editorial-container h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <NavLink
          to="/"
          className="font-display text-[1.45rem] font-semibold tracking-[-0.025em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          WhiskIt
        </NavLink>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[0.9375rem] font-medium"
        >
          {pages.map((item) => {
            const active =
              item.link === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.link);
            return (
              <NavLink
                key={item.page}
                to={item.link}
                className={`nav-link-editorial transition-colors ${
                  active
                    ? useDarkSurface
                      ? 'is-active text-[#ff9f3f]'
                      : 'is-active text-[var(--saffron-deep)]'
                    : useDarkSurface
                    ? 'text-[#d8cfc2] hover:text-white'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.page}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <NavLink
            to="/recipes"
            className="hidden sm:inline-flex editorial-btn-primary !py-2.5 !px-5 !text-[0.875rem] !min-h-[40px]"
          >
            <span>Explore Recipes</span>
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </NavLink>

          <button
            type="button"
            onClick={handleButtonToggle}
            aria-label={show ? 'Close menu' : 'Open menu'}
            aria-expanded={show}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors ${
              useDarkSurface
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-[var(--hairline-strong)] text-[var(--ink)] hover:bg-black/5'
            }`}
          >
            {show ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {show && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[var(--canvas)] border-b border-[var(--hairline)] px-6 py-6"
          >
            <div className="flex flex-col gap-1">
              {pages.map((item) => {
                const active =
                  item.link === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.link);
                return (
                  <NavLink
                    key={item.page}
                    to={item.link}
                    className={`py-3 text-[1.25rem] font-display font-medium border-b border-[var(--hairline)] last:border-b-0 flex items-center justify-between ${
                      active ? 'text-[var(--saffron-deep)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    <span>{item.page}</span>
                    <FiArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </NavLink>
                );
              })}
            </div>
            <div className="pt-5">
              <NavLink to="/recipes" className="editorial-btn-primary w-full">
                <span>Explore Recipes</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
});

export default Navbar;