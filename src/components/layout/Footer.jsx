import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import footerContent from '../../api/footer.json';
import pages from '../../api/header.json';

const Footer = memo(() => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 bg-[var(--stage)] text-[var(--stage-ink)] border-t border-[var(--stage-hairline)]">
      <div className="editorial-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[var(--stage-hairline)]">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <NavLink
              to="/"
              className="font-display text-[2rem] font-semibold tracking-[-0.03em] text-[var(--stage-ink)] inline-block"
            >
              WhiskIt
            </NavLink>
            <p className="text-[var(--stage-muted)] text-[1rem] leading-relaxed max-w-sm">
              World-class recipes, culinary facts, and stories from global kitchens—curated for cooks who care about craft.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[0.8125rem] font-medium tracking-[0.06em] uppercase text-[var(--stage-muted)]">
              Explore
            </p>
            <ul className="space-y-2.5">
              {pages.map((item) => (
                <li key={item.page}>
                  <NavLink
                    to={item.link}
                    className="nav-link-editorial text-[0.9375rem] text-[#e6dfd3] hover:text-[var(--saffron)] transition-colors"
                  >
                    {item.page}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details preserved from footer.json */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[0.8125rem] font-medium tracking-[0.06em] uppercase text-[var(--stage-muted)]">
              Get in Touch
            </p>
            <ul className="space-y-3">
              {footerContent.map((entry) => (
                <li
                  key={entry.title}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--stage-hairline)] pb-2.5 last:border-b-0"
                >
                  <span className="text-[0.8125rem] text-[var(--stage-muted)]">{entry.title}</span>
                  <span className="text-[0.9375rem] text-[var(--stage-ink)] font-medium tabular-nums">
                    {entry.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.875rem] text-[var(--stage-muted)]">
          <p>&copy; {new Date().getFullYear()} WhiskIt. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/MUmair-Ali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#e6dfd3] hover:text-[var(--saffron)] transition-colors"
            >
              <span>M.Umair Ali</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#e6dfd3] hover:text-[var(--saffron)] transition-colors whitespace-nowrap"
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