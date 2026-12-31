import { memo, useContext, useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bookmark, Search, X } from 'lucide-react';
import { RecipeContext } from '../../services/RecipeContext';
import {
  cookbookCoverImage,
  curatedHighlights,
  editorialCraftImage,
  editorialHeroImage,
  footerSpreadImage,
} from '../../services/editorialAssets';

const NAV_ITEMS = [
  {
    index: '01',
    label: 'Home',
    to: '/',
    plate: 'Plate 01 — The Table',
    caption: 'Cinematic cooking reel & seasonal inspiration',
    preview: editorialHeroImage,
  },
  {
    index: '02',
    label: 'Recipes',
    to: '/recipes',
    plate: 'Plate 02 — Pizza Margherita',
    caption: 'Live categories, world cuisines & recipe index',
    preview: curatedHighlights[0]?.image || cookbookCoverImage,
  },
  {
    index: '03',
    label: 'Saved',
    to: '/recipes?view=saved',
    plate: 'Plate 03 — Chicken Biryani',
    caption: 'Your bookmarked kitchen favorites',
    preview: curatedHighlights[1]?.image || editorialCraftImage,
  },
  {
    index: '04',
    label: 'About',
    to: '/about',
    plate: 'Plate 04 — Kitchen Craft',
    caption: 'Our story & 10-dish world archive',
    preview: editorialCraftImage,
  },
  {
    index: '05',
    label: 'Contact',
    to: '/contact',
    plate: 'Plate 05 — The Pantry',
    caption: 'Share a family dish or write to us',
    preview: footerSpreadImage,
  },
];

// Subtle curved editorial paper contour lines inspired by the reference video's left panel
const ContourLines = () => (
  <svg
    viewBox="0 0 600 900"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.16]"
    aria-hidden="true"
  >
    <g fill="none" stroke="#292820" strokeWidth="1.2">
      <path d="M-40 920 C120 620, 60 320, 260 -40" />
      <path d="M20 920 C180 620, 120 320, 320 -40" />
      <path d="M80 920 C240 620, 180 320, 380 -40" />
      <path d="M140 920 C300 620, 240 320, 440 -40" />
      <path d="M200 920 C360 620, 300 320, 500 -40" />
      <path d="M260 920 C420 620, 360 320, 560 -40" />
      <path d="M320 920 C480 620, 420 320, 620 -40" />
      <path d="M380 920 C540 620, 480 320, 680 -40" />
      <path d="M440 920 C600 620, 540 320, 740 -40" />
      <path d="M500 920 C660 620, 600 320, 800 -40" />
    </g>
  </svg>
);

const Navbar = memo(() => {
  const {
    state,
    handleButtonToggle,
    setMenuOpen,
    handleCategorySelect,
    handleSearchedMeal,
  } = useContext(RecipeContext);
  const { show, favorites, categories } = state;
  const location = useLocation();
  const navigate = useNavigate();

  const [hoveredItem, setHoveredItem] = useState(NAV_ITEMS[0]);
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const [bookSearch, setBookSearch] = useState('');
  const [scrollPct, setScrollPct] = useState(0);

  // Preload menu book preview photographs so hover plate turns are instant and seamless
  useEffect(() => {
    NAV_ITEMS.forEach((item) => {
      if (item.preview) {
        const img = new Image();
        img.src = item.preview;
      }
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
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
    if (show) {
      document.body.style.overflow = 'hidden';
      const onKey = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [show, setMenuOpen]);

  const currentSpineLabel = (() => {
    if (show) return 'Close Menu';
    if (location.pathname === '/') return 'Scroll to Explore';
    if (location.pathname.startsWith('/recipes/')) return 'Recipe Spread';
    if (location.pathname === '/recipes') {
      return location.search.includes('view=saved') ? 'Saved Collection' : 'Recipe Index';
    }
    if (location.pathname === '/about') return 'About Whiskit!';
    if (location.pathname === '/contact') return 'Contact';
    return 'Whiskit!';
  })();

  const handleCategoryJump = (categoryName) => {
    handleCategorySelect(categoryName);
    setMenuOpen(false);
    navigate('/recipes');
  };

  const handleBookSearchSubmit = (e) => {
    e.preventDefault();
    const q = bookSearch.trim();
    if (!q) return;
    handleSearchedMeal(q);
    setBookSearch('');
    setMenuOpen(false);
    navigate('/recipes');
  };

  const isRouteActive = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to.includes('view=saved')) {
      return location.pathname === '/recipes' && location.search.includes('view=saved');
    }
    return location.pathname === to && !location.search.includes('view=saved');
  };

  const displayCategories =
    categories.length > 0
      ? categories.slice(0, 6).map((c) => c.strCategory)
      : ['Chicken', 'Pasta', 'Seafood', 'Vegetarian', 'Dessert'];

  return (
    <>
      {/* DESKTOP FIXED LEFT VERTICAL BOOK-SPINE NAVIGATION RAIL */}
      <aside
        aria-label="Primary vertical navigation"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[var(--rail-w)] z-[110] bg-[var(--accent)] text-[#faf8f3] border-r border-[#292820]/20 flex-col items-center justify-between py-5 select-none"
      >
        {/* Top Stacked Brand Mark (echoing the compact corner crest) */}
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Whiskit! Home"
          className="w-[50px] py-2 bg-[#faf8f3] text-[var(--ink)] rounded-[2px] flex flex-col items-center justify-center leading-[0.88] font-display font-semibold tracking-[-0.04em] hover:bg-[#292820] hover:text-[#faf8f3] transition-colors"
        >
          <span className="text-[0.82rem]">WHISK</span>
          <span className="text-[0.95rem] italic text-[var(--accent)]">IT!</span>
        </NavLink>

        {/* Center Minimal Two-Line Toggle -> Morphs cleanly into X */}
        <button
          type="button"
          onClick={handleButtonToggle}
          aria-expanded={show}
          aria-label={show ? 'Close menu book' : 'Open menu book'}
          className="group relative w-12 h-16 flex flex-col items-center justify-center gap-2 cursor-pointer focus-visible:outline-[#faf8f3]"
        >
          <span className="relative w-7 h-5 flex items-center justify-center" aria-hidden="true">
            <span
              className={`block h-[2.5px] bg-[#faf8f3] transition-all duration-300 ease-out ${
                show
                  ? 'absolute w-6 rotate-45'
                  : 'absolute w-7 -translate-y-[4px] group-hover:w-5'
              }`}
            />
            <span
              className={`block h-[2.5px] bg-[#faf8f3] transition-all duration-300 ease-out ${
                show
                  ? 'absolute w-6 -rotate-45'
                  : 'absolute w-7 translate-y-[4px] group-hover:translate-x-[2px]'
              }`}
            />
          </span>
        </button>

        {/* Bottom Vertical Scroll Indicator + Spine Label + Saved Shortcut */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-[2px] h-10 bg-[#faf8f3]/28 overflow-hidden" aria-hidden="true">
            <div
              className="absolute top-0 left-0 w-full h-full bg-[#faf8f3] origin-top transition-transform duration-150"
              style={{ transform: `scaleY(${scrollPct})` }}
            />
          </div>

          <span className="writing-vertical text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-[#faf8f3]/92 whitespace-nowrap">
            {currentSpineLabel}
          </span>

          <NavLink
            to="/recipes?view=saved"
            onClick={() => setMenuOpen(false)}
            aria-label={`Saved recipes (${favorites.length})`}
            className="mt-1 inline-flex flex-col items-center gap-1 text-[#faf8f3]/90 hover:text-[#292820] transition-colors"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="text-[0.68rem] font-bold tabular-nums leading-none">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </div>
      </aside>

      {/* MOBILE / TABLET CLEAN TOP BAR */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-[var(--topbar-h)] z-[110] bg-[var(--accent)] text-[#faf8f3] border-b border-[#292820]/15 flex items-center justify-between px-4">
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="px-2.5 py-1 bg-[#faf8f3] text-[var(--ink)] rounded-[2px] font-display text-[1.15rem] font-semibold tracking-[-0.03em] leading-none"
        >
          Whiskit<span className="italic text-[var(--accent)]">!</span>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink
            to="/recipes?view=saved"
            onClick={() => setMenuOpen(false)}
            aria-label={`Saved recipes (${favorites.length})`}
            className="inline-flex items-center gap-1 min-w-[44px] h-[44px] px-2 text-[#faf8f3]"
          >
            <Bookmark className="w-[18px] h-[18px]" aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="text-[0.8125rem] font-semibold tabular-nums">
                {favorites.length}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={handleButtonToggle}
            aria-expanded={show}
            aria-label={show ? 'Close menu book' : 'Open menu book'}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[2px] bg-[#292820] text-[#faf8f3] text-[0.8125rem] font-semibold uppercase tracking-[0.08em]"
          >
            <span>{show ? 'Close' : 'Menu'}</span>
            {show ? <X className="w-4 h-4" /> : (
              <span className="flex flex-col gap-[4px] w-4" aria-hidden="true">
                <span className="block h-[2px] w-full bg-current" />
                <span className="block h-[2px] w-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* FULLSCREEN TWO-PAGE MENU BOOK UNFOLDING FROM THE LEFT VERTICAL SPINE */}
      <AnimatePresence>
        {show && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Whiskit! Navigation Book"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 lg:left-[var(--rail-w)] pt-[var(--topbar-h)] lg:pt-0 z-[105] bg-[#1d1a15]/70 backdrop-blur-[2px] book-stage overflow-hidden"
          >
            <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 bg-[#292820] p-0 lg:p-3 lg:pl-0 gap-0 lg:gap-3 book-preserve-3d">
              {/* LEFT BOOK PAGE — Bold Stacked Editorial Navigation unfolding from the Spine */}
              <motion.div
                initial={{
                  rotateY: -78,
                  x: '-8%',
                  opacity: 0.55,
                  clipPath: 'inset(0% 100% 0% 0%)',
                }}
                animate={{
                  rotateY: 0,
                  x: '0%',
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }}
                exit={{
                  rotateY: -72,
                  x: '-10%',
                  opacity: 0.35,
                  clipPath: 'inset(0% 100% 0% 0%)',
                }}
                transition={{
                  duration: 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="relative h-full bg-[var(--accent)] text-[#faf8f3] p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between overflow-y-auto shadow-[12px_0_40px_rgba(0,0,0,0.28)]"
              >
                <ContourLines />

                {/* Oversized Stacked Navigation Links — exact kinetic arrow push from reference video */}
                <nav
                  aria-label="Menu book navigation"
                  className="relative z-10 flex flex-col items-start pt-2 lg:pt-4"
                >
                  {NAV_ITEMS.map((item, idx) => {
                    const active = isRouteActive(item.to);
                    const isHovered = hoveredLabel === item.label;

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -26 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -18 }}
                        transition={{
                          delay: 0.14 + idx * 0.055,
                          duration: 0.48,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-full"
                      >
                        <NavLink
                          to={item.to}
                          onMouseEnter={() => {
                            setHoveredItem(item);
                            setHoveredLabel(item.label);
                          }}
                          onMouseLeave={() => setHoveredLabel(null)}
                          onFocus={() => {
                            setHoveredItem(item);
                            setHoveredLabel(item.label);
                          }}
                          onClick={() => setMenuOpen(false)}
                          className="group relative inline-flex items-center py-0.5 leading-[0.95] transition-colors"
                        >
                          {/* Bold directional arrow slides in smoothly from left on hover/active */}
                          <span
                            className={`inline-flex items-center justify-center overflow-hidden transition-all duration-300 ease-out ${
                              isHovered || (!hoveredLabel && active)
                                ? 'w-[clamp(2.4rem,4.6vw,4.2rem)] mr-2.5 opacity-100'
                                : 'w-0 mr-0 opacity-0'
                            }`}
                            aria-hidden="true"
                          >
                            <ArrowRight
                              strokeWidth={2.6}
                              className="w-[clamp(2.2rem,4.2vw,3.9rem)] h-[clamp(2.2rem,4.2vw,3.9rem)] text-[#1f1c16] shrink-0"
                            />
                          </span>

                          <span
                            className={`font-display font-semibold uppercase tracking-[-0.03em] text-[clamp(2.85rem,6.6vw,5.6rem)] transition-colors duration-200 ${
                              isHovered
                                ? 'text-[#1f1c16]'
                                : active && !hoveredLabel
                                ? 'text-[#1f1c16]'
                                : 'text-[#faf8f3]'
                            }`}
                          >
                            {item.label}
                          </span>

                          {item.label === 'Saved' && favorites.length > 0 && (
                            <span className="ml-3 self-start mt-2 text-[1rem] font-semibold tabular-nums text-[#faf8f3]/85">
                              ({favorites.length})
                            </span>
                          )}
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Bottom Compact Editorial Utility Row: Quick Search & Live Categories */}
                <div className="relative z-10 pt-8 mt-8 border-t border-[#faf8f3]/24 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="flex flex-col gap-1.5 text-[0.78rem] font-semibold tracking-[0.12em] uppercase">
                    <span className="text-[#faf8f3]/70 mb-1">Browse Chapters</span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {displayCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleCategoryJump(cat)}
                          className="text-[#faf8f3] hover:text-[#1f1c16] transition-colors cursor-pointer"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleBookSearchSubmit} className="flex items-center gap-1.5 w-full sm:w-auto sm:min-w-[230px]">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-[#faf8f3]/75 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={bookSearch}
                        onChange={(e) => setBookSearch(e.target.value)}
                        placeholder="Find a recipe…"
                        aria-label="Search recipes"
                        className="w-full h-9 pl-8 pr-3 bg-[#1f1c16]/25 border border-[#faf8f3]/30 rounded-[2px] text-[0.875rem] text-[#faf8f3] placeholder:text-[#faf8f3]/65 focus:outline-none focus:border-[#faf8f3]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-9 px-3 rounded-[2px] bg-[#1f1c16] text-[#faf8f3] text-[0.75rem] font-semibold uppercase tracking-[0.08em] hover:bg-[#faf8f3] hover:text-[#1f1c16] transition-colors cursor-pointer"
                    >
                      Go
                    </button>
                  </form>
                </div>
              </motion.div>

              {/* RIGHT BOOK PAGE — Full-Height Framed Editorial Photography Plate */}
              <motion.div
                initial={{
                  rotateY: -44,
                  x: '-12%',
                  opacity: 0.3,
                  clipPath: 'inset(0% 100% 0% 0%)',
                }}
                animate={{
                  rotateY: 0,
                  x: '0%',
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }}
                exit={{
                  rotateY: -38,
                  x: '-10%',
                  opacity: 0,
                  clipPath: 'inset(0% 100% 0% 0%)',
                }}
                transition={{
                  duration: 0.72,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="hidden lg:flex relative h-full bg-[#faf8f3] p-4 flex-col justify-between overflow-hidden"
              >
                <div className="relative flex-1 overflow-hidden bg-[var(--surface)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredItem.index}
                      src={hoveredItem.preview}
                      alt={hoveredItem.caption}
                      initial={{
                        clipPath: 'inset(0% 100% 0% 0%)',
                        scale: 1.07,
                      }}
                      animate={{
                        clipPath: 'inset(0% 0% 0% 0%)',
                        scale: 1,
                      }}
                      exit={{
                        clipPath: 'inset(0% 0% 0% 100%)',
                        scale: 1.02,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>
                </div>

                {/* Printed Cookbook Plate Caption along bottom margin */}
                <div className="pt-3 flex items-baseline justify-between gap-4 text-[0.8125rem] text-[var(--ink-secondary)]">
                  <span className="font-display italic">{hoveredItem.plate}</span>
                  <span>{hoveredItem.caption}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default Navbar;