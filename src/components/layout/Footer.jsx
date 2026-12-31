import { memo, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import footerContent from '../../api/footer.json';
import { RecipeContext } from '../../services/RecipeContext';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Discover Recipes', to: '/recipes' },
  { label: 'Saved Collection', to: '/recipes?view=saved' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Footer = memo(() => {
  const { state, handleCategorySelect } = useContext(RecipeContext);
  const { categories } = state;
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCatClick = (catName) => {
    handleCategorySelect(catName);
    navigate('/recipes');
  };

  return (
    <footer className="bg-[var(--surface)] text-[var(--ink)] border-t border-[var(--border)]">
      <div className="ed-container pt-16 md:pt-24 pb-12">
        {/* Oversized Concluding Brand Composition */}
        <div className="pb-14 border-b border-[var(--border-strong)] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
              WhiskIt Editorial Journal
            </p>
            <NavLink
              to="/"
              className="font-display font-medium tracking-[-0.04em] leading-[0.9] text-[clamp(3.6rem,9.5vw,8rem)] text-[var(--ink)] hover:text-[var(--accent)] transition-colors block"
            >
              WhiskIt<span className="italic text-[var(--accent)]">.</span>
            </NavLink>
          </div>
          <p className="text-[1.02rem] leading-[1.68] text-[var(--ink-secondary)] max-w-sm lg:pb-2">
            Thoughtfully curated recipes, global food stories, and calm kitchen tools built for everyday cooks.
          </p>
        </div>

        {/* Navigation, Categories & Contact */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[var(--border)]">
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Explore
            </p>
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

          <div className="lg:col-span-5 space-y-4">
            <p className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Categories
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {(categories.length > 0
                ? categories.slice(0, 10).map((c) => c.strCategory)
                : ['Beef', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegetarian']
              ).map((name) => (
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

          <div className="lg:col-span-4 space-y-4">
            <p className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Contact
            </p>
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
          <p>&copy; {new Date().getFullYear()} WhiskIt. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/MUmair-Ali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <span>M.Umair Ali</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Back to top</span>
              <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;