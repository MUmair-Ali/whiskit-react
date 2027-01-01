import { memo, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import footerContent from '../../api/footer.json';
import { RecipeContext } from '../../services/RecipeContext';
import { footerSpreadImage } from '../../services/editorialAssets';
import { BookmarkRibbonIcon } from '../UI/CulinaryIcons';
import SmoothImage from '../UI/SmoothImage';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Discover Recipes', to: '/recipes' },
  { label: 'Saved Collection', to: '/recipes?view=saved' },
  { label: 'About Whiskit!', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Footer = memo(() => {
  const { state, handleCategorySelect, handleAreaSelect } = useContext(RecipeContext);
  const { categories, areas } = state;
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCatClick = (catName) => {
    handleCategorySelect(catName);
    navigate('/recipes');
  };

  const handleAreaClick = (areaName) => {
    handleAreaSelect(areaName);
    navigate('/recipes');
  };

  const displayCategories =
    categories.length > 0
      ? categories.slice(0, 8).map((c) => c.strCategory)
      : ['Beef', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegetarian'];

  const popularAreas = ['Italian', 'Indian', 'Japanese', 'Mexican', 'French', 'Thai'];
  const displayAreas =
    areas.length > 0
      ? popularAreas.filter((name) => areas.includes(name))
      : popularAreas;

  return (
    <footer className="relative bg-[var(--surface)] text-[var(--ink)] border-t border-[var(--border-strong)] overflow-hidden">
      {/* Subtle bookmark ribbon detail descending from top edge */}
      <BookmarkRibbonIcon
        className="absolute top-0 right-[8%] w-5 h-9 text-[var(--accent)] opacity-90 pointer-events-none"
      />

      <div className="ed-container pt-16 md:pt-24 pb-12">
        {/* Final Cookbook Spread: Oversized Closing Statement + Atmospheric Photography */}
        <div className="pb-16 border-b border-[var(--border-strong)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
              Colophon — Final Spread
            </p>
            <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.02] text-[clamp(2.4rem,4.6vw,3.9rem)]">
              Cook well, share{' '}
              <span className="italic text-[var(--accent)]">generously.</span>
            </h2>
            <p className="text-[1.05rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[42ch]">
              Thank you for cooking with Whiskit!. Keep exploring new regional kitchens, bookmark dishes you return to, and make every page your own.
            </p>
            <NavLink
              to="/"
              className="font-display font-medium tracking-[-0.04em] leading-[0.9] text-[clamp(3.2rem,7.2vw,6.2rem)] text-[var(--ink)] hover:text-[var(--accent)] transition-colors inline-block pt-2"
            >
              Whiskit<span className="italic text-[var(--accent)]">!</span>
            </NavLink>
          </div>

          <figure className="lg:col-span-6 space-y-2.5">
            <div className="overflow-hidden rounded-[3px] aspect-[16/10] bg-[var(--bg)] border border-[var(--border)]">
              <SmoothImage
                src={footerSpreadImage}
                alt="Sunlit linen kitchen table with torn sourdough bread, stoneware bowls, olive oil carafe, and fresh thyme"
                eager
              />
            </div>
            <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
              Endplate — Until the next table is set
            </figcaption>
          </figure>
        </div>

        {/* Printed Cookbook Directory */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[var(--border)]">
          <div className="lg:col-span-3 space-y-4">
            <p className="font-display italic text-[1.05rem] text-[var(--ink)]">Explore</p>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    className="ed-link text-[0.95rem] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-display italic text-[1.05rem] text-[var(--ink)]">Categories</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {displayCategories.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleCatClick(name)}
                  className="ed-link text-[0.95rem] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-display italic text-[1.05rem] text-[var(--ink)]">Cuisines</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {displayAreas.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleAreaClick(name)}
                  className="ed-link text-[0.95rem] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <p className="font-display italic text-[1.05rem] text-[var(--ink)]">Contact</p>
            <dl className="space-y-3">
              {footerContent.map((entry) => (
                <div
                  key={entry.title}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-2.5 last:border-b-0"
                >
                  <dt className="text-[0.8125rem] text-[var(--ink-muted)]">{entry.title}</dt>
                  <dd className="text-[0.9375rem] font-medium text-[var(--ink)] tabular-nums">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom Copyright & Utilities */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.875rem] text-[var(--ink-muted)]">
          <p>&copy; {new Date().getFullYear()} Whiskit!. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/MUmair-Ali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <span>M.Umair Ali</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;