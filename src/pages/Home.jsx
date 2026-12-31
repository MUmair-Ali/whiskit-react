import { memo, useContext, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowDown, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { RecipeContext } from '../services/RecipeContext';
import {
  curatedHighlights,
  editorialCraftImage,
  editorialHeroImage,
  editorialPrepImage,
} from '../services/editorialAssets';
import factsData from '../api/facts.json';
import dishesFactsData from '../api/dishesFacts.json';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_WORDS = [
  'Italian Classics',
  'Pakistani Biryani',
  'Indian Curries',
  'Artisan Pasta',
  'Fresh Seafood',
  'Seasonal Vegetarian',
  'Slow-Simmered Stews',
  'Everyday Desserts',
];

const Home = memo(() => {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const { handleCategorySelect } = useContext(RecipeContext);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Hero typography line reveals
      gsap.from('.hero-line', {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
        clearProps: 'transform',
      });

      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.35,
        clearProps: 'transform,opacity',
      });

      // Organic clip-path reveal on hero photo
      gsap.from('.hero-mask', {
        clipPath: 'inset(10% 0% 0% 0% round 4px)',
        scale: 1.06,
        duration: 1.1,
        ease: 'power3.out',
        delay: 0.2,
        clearProps: 'clipPath,transform',
      });

      // Scroll-triggered ingredient/dish organic image masks
      gsap.utils.toArray('.ed-mask-reveal').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(8% 0% 8% 0% round 4px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 4px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              end: 'top 38%',
              scrub: 0.55,
            },
          }
        );
      });

      // Subtle scroll parallax on photography
      gsap.utils.toArray('.ed-parallax-slow').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Opposing parallax for layered ingredient photo
      gsap.fromTo(
        '.ed-layer-float',
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-composition',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Staggered editorial copy entrance
      gsap.utils.toArray('.ed-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleBrowseCategory = (cat) => {
    handleCategorySelect(cat);
    navigate('/recipes');
  };

  return (
    <div ref={pageRef} className="w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      {/* 1. EDITORIAL HERO SPREAD */}
      <section className="min-h-[calc(100vh-var(--topbar-h))] lg:min-h-screen flex flex-col justify-between pt-8 lg:pt-12 pb-8 bg-[var(--bg)]">
        <div className="ed-container my-auto py-8 lg:py-10 space-y-10 lg:space-y-12">
          {/* Oversized Header Copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="hero-fade text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)] mb-4">
                WhiskIt Culinary Journal
              </p>
              <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.01] text-[clamp(2.8rem,6.5vw,5.6rem)] text-[var(--ink)]">
                <span className="block overflow-hidden">
                  <span className="hero-line block">Every dish starts</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block">
                    with <span className="italic text-[var(--accent)]">good craft.</span>
                  </span>
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-6 hero-fade lg:pb-2">
              <p className="text-[1.05rem] leading-[1.65] text-[var(--ink-secondary)] max-w-[38ch]">
                World-class recipes at your fingertips. Fast, flavorful, and foolproof—designed to turn everyday cooking into something worth sharing.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <NavLink to="/recipes" className="btn-primary">
                  <span>Discover Recipes</span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </NavLink>
                <a href="#philosophy" className="ed-link text-[0.9375rem] font-semibold text-[var(--ink)]">
                  <span>Our Story</span>
                </a>
              </div>
            </div>
          </div>

          {/* Dominant Bright Editorial Photography Frame */}
          <figure className="space-y-3">
            <div className="relative overflow-hidden rounded-[4px] aspect-[16/9] lg:aspect-[21/9] bg-[var(--surface)]">
              <img
                src={editorialHeroImage}
                alt="Artisanal sourdough tartines with whipped ricotta, figs, thyme, and golden honey poured on linen"
                className="hero-mask ed-parallax-slow w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[var(--ink-muted)]">
              <span className="font-display italic">
                Fig. 01 — Whipped ricotta, fresh figs &amp; warm wildflower honey on sourdough
              </span>
              <span className="tabular-nums">Natural Light · Editorial Study</span>
            </figcaption>
          </figure>
        </div>

        {/* Bottom Hairline Scroll Ribbon */}
        <div className="ed-container border-t border-[var(--border)] pt-5 flex items-center justify-between gap-4 text-[0.8125rem] text-[var(--ink-muted)]">
          <a
            href="#philosophy"
            className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
          >
            <FiArrowDown className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Scroll to explore the journal</span>
          </a>
          <span className="hidden sm:inline tabular-nums">
            {dishesFactsData.length} World Classics · {factsData.length} Culinary Notes
          </span>
        </div>
      </section>

      {/* 2. HORIZONTAL CULINARY MARQUEE RIBBON */}
      <div
        className="ed-marquee-wrap bg-[var(--surface)] border-y border-[var(--border)] py-5 overflow-hidden"
        aria-label="Featured culinary styles"
      >
        <div className="ed-marquee-track items-center">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
            <button
              key={`${word}-${i}`}
              type="button"
              onClick={() => handleBrowseCategory('All')}
              className="inline-flex items-center gap-7 px-4 text-[0.95rem] font-display italic text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <span>{word}</span>
              <span className="text-[var(--border-strong)] not-italic" aria-hidden="true">
                /
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. PHILOSOPHY & LAYERED INGREDIENT STORYTELLING */}
      <section
        id="philosophy"
        className="story-composition bg-[var(--surface)] py-20 md:py-32 border-b border-[var(--border)]"
      >
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Layered dual food photography */}
          <div className="lg:col-span-6 relative pb-12 lg:pb-16 pr-6 lg:pr-14">
            <div className="ed-mask-reveal overflow-hidden rounded-[4px] aspect-[3/4] bg-[var(--bg)] max-w-[460px]">
              <img
                src={editorialPrepImage}
                alt="Heirloom cherry tomatoes, fresh basil, sage, olive oil, flaky salt, and dusted flour rolling pin"
                className="ed-parallax-slow w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="ed-layer-float hidden sm:block absolute bottom-0 right-0 w-[56%] overflow-hidden rounded-[4px] aspect-[16/10] bg-[var(--surface-pure)] border-[6px] border-[var(--surface)]">
              <img
                src={editorialCraftImage}
                alt="Artisan kitchen workbench with stoneware bowl, saffron, and star anise"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Editorial prose & subtle animated steam motif */}
          <div className="lg:col-span-6 space-y-7 ed-reveal">
            <div className="flex items-center gap-3">
              {/* Minimal rising-steam hairline motif */}
              <svg
                viewBox="0 0 24 28"
                className="w-5 h-6 text-[var(--accent)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path className="ed-steam-1" d="M8 22 C6 17, 10 13, 8 7" />
                <path className="ed-steam-2" d="M16 24 C14 18, 18 14, 16 8" />
              </svg>
              <span className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
                01. Our Philosophy
              </span>
            </div>

            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(2.1rem,3.8vw,3.3rem)]">
              Food is more than sustenance. It is culture, patience, and craft.
            </h2>

            <p className="text-[1.0625rem] leading-[1.78] text-[var(--ink-secondary)] max-w-[54ch] first-letter:font-display first-letter:text-[3.2rem] first-letter:float-left first-letter:leading-[0.85] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[var(--accent)]">
              From bustling street food stalls across Asia to quiet neighbourhood bakeries in Europe, WhiskIt brings together dependable recipes, fascinating culinary stories, and practical preparation notes for home cooks everywhere.
            </p>

            <p className="text-[1.02rem] leading-[1.72] text-[var(--ink-secondary)] max-w-[54ch]">
              Whether you are putting together a quick weeknight dinner or cooking slowly for friends on Sunday, our mission is to make every step feel clear, unhurried, and genuinely rewarding.
            </p>

            <div className="pt-4 border-t border-[var(--border-strong)] grid grid-cols-3 gap-6 max-w-md">
              <div>
                <span className="font-display text-[1.9rem] font-medium tabular-nums block leading-none">
                  350+
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  Pasta shapes
                </span>
              </div>
              <div>
                <span className="font-display text-[1.9rem] font-medium tabular-nums block leading-none">
                  14
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  Categories
                </span>
              </div>
              <div>
                <span className="font-display text-[1.9rem] font-medium tabular-nums block leading-none">
                  10
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  World icons
                </span>
              </div>
            </div>

            <div className="pt-2">
              <NavLink to="/about" className="btn-secondary">
                <span>Read Our Full Story</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL HIGHLIGHTS — ASYMMETRICAL EDITORIAL SPREADS */}
      <section className="bg-[var(--bg)] py-20 md:py-32">
        <div className="ed-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border)] ed-reveal">
            <div>
              <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)] mb-3">
                02. Featured Dishes
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2.1rem,4.2vw,3.5rem)]">
                Global culinary highlights.
              </h2>
            </div>
            <NavLink
              to="/recipes"
              className="ed-link text-[0.95rem] font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors self-start md:self-auto"
            >
              <span>Explore full recipe index</span>
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {curatedHighlights.map((dish, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={dish.name}
                  className="py-16 md:py-22 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ed-reveal"
                >
                  <figure
                    className={`lg:col-span-7 space-y-2.5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <NavLink
                      to={`/recipes/${encodeURIComponent(dish.name)}`}
                      className="block group"
                    >
                      <div className="ed-mask-reveal overflow-hidden rounded-[4px] aspect-[4/3] bg-[var(--surface)]">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="ed-parallax-slow w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </NavLink>
                    <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
                      Fig. 0{idx + 2} — {dish.name}, {dish.origin}
                    </figcaption>
                  </figure>

                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <p className="text-[0.8125rem] font-medium text-[var(--ink-muted)] tabular-nums">
                      <span className="text-[var(--accent)]">0{idx + 1}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{dish.origin}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{dish.category}</span>
                    </p>
                    <h3 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2rem,3.4vw,3rem)]">
                      {dish.name}
                    </h3>
                    <p className="text-[1.0625rem] leading-[1.72] text-[var(--ink-secondary)] max-w-[40ch]">
                      {dish.highlight}
                    </p>
                    <div className="pt-2">
                      <NavLink
                        to={`/recipes/${encodeURIComponent(dish.name)}`}
                        className="btn-secondary"
                      >
                        <span>View Recipe</span>
                        <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                      </NavLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DID YOU KNOW? — HAIRLINE EDITORIAL FOOD FACTS */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)] py-20 md:py-28">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5 ed-reveal">
            <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--olive-deep)]">
              03. Kitchen Almanac
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,3.2vw,2.75rem)]">
              Fascinating notes from food history.
            </h2>
            <p className="text-[0.98rem] leading-[1.7] text-[var(--ink-secondary)]">
              Short stories behind the ingredients, pastas, spices, and traditions we cook with every day.
            </p>
            <div className="pt-2">
              <NavLink
                to="/about#archive"
                className="ed-link text-[0.9375rem] font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Open 10-dish world archive</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-strong)] border-t border-b border-[var(--border-strong)]">
            {factsData.map((item) => (
              <div
                key={item.id}
                className="py-6 grid grid-cols-12 gap-4 items-baseline ed-reveal"
              >
                <span className="col-span-2 sm:col-span-1 font-display italic text-[1.25rem] font-medium text-[var(--accent)] tabular-nums">
                  0{item.id}
                </span>
                <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.68] text-[var(--ink)]">
                  {item.fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONCLUDING EDITORIAL INVITATION */}
      <section className="bg-[var(--bg)] py-24 md:py-32">
        <div className="ed-container ed-reveal text-center max-w-3xl mx-auto space-y-7">
          <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
            Ready to Cook
          </p>
          <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[clamp(2.5rem,5.2vw,4.5rem)]">
            Cook something worth <span className="italic text-[var(--accent)]">remembering.</span>
          </h2>
          <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[48ch] mx-auto">
            Browse global recipes, scale ingredient quantities, track steps with a kitchen timer, and keep your favorites in one place.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <NavLink to="/recipes" className="btn-accent">
              <span>Browse All Recipes</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </NavLink>
            <NavLink to="/recipes?view=saved" className="btn-secondary">
              <span>Saved Collection</span>
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
});

export default Home;