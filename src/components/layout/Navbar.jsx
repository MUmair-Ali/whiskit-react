import { memo, useContext, useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiBookmark } from 'react-icons/fi';
import { RecipeContext } from '../../services/RecipeContext';
import footerContent from '../../api/footer.json';
import {
  curatedHighlights,
  editorialCraftImage,
  editorialHeroImage,
  editorialPrepImage,
} from '../../services/editorialAssets';

const NAV_ITEMS = [
  {
    index: '01',
    label: 'Home',
    to: '/',
    preview: editorialHeroImage,
    note: 'Editorial stories & seasonal inspiration',
  },
  {
    index: '02',
    label: 'Discover Recipes',
    to: '/recipes',
    preview: curatedHighlights[0]?.image || editorialHeroImage,
    note: 'Search & filter global dishes',
  },
  {
    index: '03',
    label: 'Saved Collection',
    to: '/recipes?view=saved',
    preview: curatedHighlights[1]?.image || editorialPrepImage,
    note: 'Your bookmarked kitchen favorites',
  },
  {
    index: '04',
    label: 'About',
    to: '/about',
    preview: editorialCraftImage,
    note: 'Our philosophy & world dish archive',
  },
  {
    index: '05',
    label: 'Contact',
    to: '/contact',
    preview: editorialPrepImage,
    note: 'Share a dish or get in touch',
  },
];

const Navbar = memo(() => {
  const { state, handleButtonToggle, setMenuOpen, handleCategorySelect } =
    useContext(RecipeContext);
  const { show, favorites, categories } = state;
  const location = useLocation();
  const navigate = useNavigate();

  const [hoveredPreview, setHoveredPreview] = useState(NAV_ITEMS[0].preview);
  const [hoveredNote, setHoveredNote] = useState(NAV_ITEMS[0].note);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, setMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (show) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [show, setMenuOpen]);

  const currentLabel = (() => {
    if (location.pathname === '/') return 'Home';
    if (location.pathname.startsWith('/recipes/')) return 'Recipe';
    if (location.pathname === '/recipes') {
      return location.search.includes('view=saved') ? 'Collection' : 'Recipes';
    }
    if (location.pathname === '/about') return 'About';
    if (location.pathname === '/contact') return 'Contact';
    return 'WhiskIt';
  })();

  const handleCategoryJump = (categoryName) => {
    handleCategorySelect(categoryName);
    setMenuOpen(false);
    navigate('/recipes');
  };

  return (
    <>
      {/* DESKTOP FIXED LEFT VERTICAL EDITORIAL NAVIGATION RAIL */}
      <aside
        aria-label="Primary vertical navigation"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[var(--rail-w)] z-[80] bg-[var(--bg)] border-r border-[var(--border)] flex-col items-center justify-between py-7 select-none"
      >
        {/* Top Wordmark Monogram */}
        <NavLink
          to="/"
          aria-label="WhiskIt Home"
          className="font-display italic text-[1.65rem] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors leading-none"
        >
          W
        </NavLink>

        {/* Center Editorial Menu Trigger & Current Section Label */}
        <div className="flex flex-col items-center gap-8">
          <button
            type="button"
            onClick={handleButtonToggle}
            aria-expanded={show}
            aria-label={show ? 'Close navigation menu' : 'Open navigation menu'}
            className="group flex flex-col items-center gap-3 py-2 text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span className="flex flex-col gap-[5px] w-6 items-center" aria-hidden="true">
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ${
                  show ? 'w-5 rotate-45 translate-y-[3.25px]' : 'w-6 group-hover:w-5'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ${
                  show ? 'w-5 -rotate-45 -translate-y-[3.25px]' : 'w-4 group-hover:w-6'
                }`}
              />
            </span>
            <span className="writing-vertical text-[0.7rem] font-semibold tracking-[0.16em] uppercase">
              {show ? 'Close' : 'Menu'}
            </span>
          </button>

          <span className="block w-px h-8 bg-[var(--border-strong)]" aria-hidden="true" />

          <span className="writing-vertical text-[0.7rem] font-medium tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            {currentLabel}
          </span>
        </div>

        {/* Bottom Saved Collection Shortcut + Vertical Scroll Hairline */}
        <div className="flex flex-col items-center gap-5">
          <div className="relative w-px h-14 bg-[var(--border)] overflow-hidden" aria-hidden="true">
            <div
              className="absolute top-0 left-0 w-full bg-[var(--accent)] origin-top transition-transform duration-150"
              style={{ height: '100%', transform: `scaleY(${scrollPct})` }}
            />
          </div>

          <NavLink
            to="/recipes?view=saved"
            aria-label={`Saved recipes (${favorites.length})`}
            className="relative inline-flex flex-col items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <FiBookmark className="w-[18px] h-[18px]" aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="text-[0.65rem] font-semibold tabular-nums text-[var(--accent)] leading-none">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </div>
      </aside>

      {/* MOBILE / TABLET CLEAN TOP BAR */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-[var(--topbar-h)] z-[80] bg-[var(--bg)]/96 border-b border-[var(--border)] flex items-center justify-between px-5">
        <NavLink
          to="/"
          className="font-display text-[1.45rem] font-medium tracking-[-0.025em] text-[var(--ink)] whitespace-nowrap"
        >
          WhiskIt
        </NavLink>

        <div className="flex items-center gap-3">
          <NavLink
            to="/recipes?view=saved"
            aria-label={`Saved recipes (${favorites.length})`}
            className="inline-flex items-center justify-center gap-1 min-w-[44px] h-[44px] px-2 text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <FiBookmark className="w-[18px] h-[18px]" aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="text-[0.75rem] font-semibold tabular-nums text-[var(--accent)]">
                {favorites.length}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={handleButtonToggle}
            aria-expanded={show}
            aria-label={show ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center gap-2.5 min-h-[44px] px-4 rounded-full border border-[var(--border-strong)] text-[0.8125rem] font-semibold tracking-[0.06em] uppercase text-[var(--ink)]"
          >
            <span>{show ? 'Close' : 'Menu'}</span>
            <span className="flex flex-col gap-[4px] w-4" aria-hidden="true">
              <span
                className={`block h-[1.5px] bg-current transition-transform duration-300 ${
                  show ? 'rotate-45 translate-y-[2.75px]' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-transform duration-300 ${
                  show ? '-rotate-45 -translate-y-[2.75px]' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* MONUMENT-INSPIRED FULLSCREEN EDITORIAL MENU OVERLAY */}
      <AnimatePresence>
        {show && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] bg-[var(--surface)] text-[var(--ink)] lg:pl-[var(--rail-w)] pt-[var(--topbar-h)] lg:pt-0 overflow-y-auto"
          >
            <div className="min-h-full ed-container py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              {/* Primary Oversized Editorial Links */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-12">
                <div className="flex flex-col">
                  <p className="text-[0.75rem] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-6">
                    Navigation
                  </p>
                  <nav className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                    {NAV_ITEMS.map((item, idx) => {
                      const active =
                        item.to === '/'
                          ? location.pathname === '/'
                          : item.to.includes('view=saved')
                          ? location.pathname === '/recipes' &&
                            location.search.includes('view=saved')
                          : location.pathname === item.to;

                      return (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.14 + idx * 0.055,
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <NavLink
                            to={item.to}
                            onMouseEnter={() => {
                              setHoveredPreview(item.preview);
                              setHoveredNote(item.note);
                            }}
                            onFocus={() => {
                              setHoveredPreview(item.preview);
                              setHoveredNote(item.note);
                            }}
                            className="group py-5 flex items-baseline justify-between gap-4 transition-colors"
                          >
                            <div className="flex items-baseline gap-5">
                              <span className="text-[0.8125rem] font-medium tabular-nums text-[var(--accent)]">
                                {item.index}
                              </span>
                              <span
                                className={`font-display text-[clamp(2rem,4.4vw,3.75rem)] font-medium tracking-[-0.025em] leading-[1.05] transition-colors ${
                                  active
                                    ? 'italic text-[var(--accent)]'
                                    : 'text-[var(--ink)] group-hover:text-[var(--accent)]'
                                }`}
                              >
                                {item.label}
                              </span>
                            </div>
                            <FiArrowUpRight
                              className="w-5 h-5 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--accent)] shrink-0"
                              aria-hidden="true"
                            />
                          </NavLink>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* Live Categories Quick Jump */}
                {categories.length > 0 && (
                  <div className="space-y-4">
                    <p className="text-[0.75rem] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                      Browse Categories
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                      {categories.slice(0, 10).map((cat) => (
                        <button
                          key={cat.idCategory || cat.strCategory}
                          type="button"
                          onClick={() => handleCategoryJump(cat.strCategory)}
                          className="ed-link text-[0.95rem] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                        >
                          {cat.strCategory}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Editorial Photography Preview + Contact Info */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pl-8">
                <div className="hidden lg:block space-y-3">
                  <div className="relative overflow-hidden rounded-[4px] aspect-[4/3] bg-[var(--bg)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={hoveredPreview}
                        src={hoveredPreview}
                        alt=""
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                  </div>
                  <p className="font-display italic text-[0.95rem] text-[var(--ink-secondary)]">
                    {hoveredNote}
                  </p>
                </div>

                <dl className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                  {footerContent.map((entry) => (
                    <div
                      key={entry.title}
                      className="py-3 flex items-baseline justify-between gap-4 text-[0.9rem]"
                    >
                      <dt className="text-[var(--ink-muted)]">{entry.title}</dt>
                      <dd className="font-medium text-[var(--ink)] tabular-nums">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default Navbar;