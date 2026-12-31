import { memo, useContext, useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Shuffle,
} from 'lucide-react';
import { RecipeContext } from '../services/RecipeContext';
import CinematicHeroReel from '../components/UI/CinematicHeroReel';
import { SteamWispIcon, WhiskIcon } from '../components/UI/CulinaryIcons';
import {
  cookbookCoverImage,
  curatedHighlights,
  editorialPrepImage,
  heroCinemaFrames,
} from '../services/editorialAssets';
import factsData from '../api/facts.json';
import dishesFactsData from '../api/dishesFacts.json';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_STYLES = [
  'Italian Classics',
  'Pakistani Biryani',
  'Indian Curries',
  'Handmade Pasta',
  'Coastal Seafood',
  'Seasonal Vegetarian',
  'Slow-Simmered Stews',
  'Warm Desserts',
];

const FEATURED_AREAS = [
  'Italian',
  'Indian',
  'Japanese',
  'Mexican',
  'French',
  'Thai',
  'Moroccan',
  'Greek',
  'Spanish',
  'Turkish',
];

const Home = memo(() => {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const { state, handleCategorySelect, handleAreaSelect, fetchRandomRecipe } =
    useContext(RecipeContext);
  const { categories, areas } = state;

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [findingRandom, setFindingRandom] = useState(false);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Hero centered editorial entrance
      gsap.from('.hero-line', {
        yPercent: 108,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power3.out',
        delay: 0.18,
        clearProps: 'transform',
      });

      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.42,
        clearProps: 'transform,opacity',
      });

      // Restrained scroll-linked parallax on full-bleed hero reel
      gsap.to('.hero-reel-layer', {
        yPercent: 14,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Scroll-triggered organic image masks (like unfolding cookbook plates)
      gsap.utils.toArray('.ed-mask-reveal').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(9% 0% 7% 0% round 3px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 3px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              end: 'top 36%',
              scrub: 0.78,
            },
          }
        );
      });

      // Restrained parallax inside framed photography
      gsap.utils.toArray('.ed-parallax-slow').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5, scale: 1.08, force3D: true },
          {
            yPercent: 5,
            scale: 1.02,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      // Opposing parallax for layered culinary still
      gsap.fromTo(
        '.ed-layer-float',
        { y: 26, force3D: true },
        {
          y: -26,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-composition',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );

      // Editorial copy reveal
      gsap.utils.toArray('.ed-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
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

  const handleBrowseArea = (area) => {
    handleAreaSelect(area);
    navigate('/recipes');
  };

  const handleSurpriseMe = async () => {
    if (findingRandom) return;
    setFindingRandom(true);
    const random = await fetchRandomRecipe();
    setFindingRandom(false);
    if (random?.idMeal) {
      navigate(`/recipes/${encodeURIComponent(random.idMeal)}`);
    } else {
      navigate('/recipes');
    }
  };

  const activeFrame = heroCinemaFrames[heroIndex] || heroCinemaFrames[0];
  const displayAreas = areas.length > 0 ? areas.slice(0, 12) : FEATURED_AREAS;
  const displayCategories =
    categories.length > 0
      ? categories.slice(0, 10).map((c) => c.strCategory)
      : ['Beef', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegetarian'];

  return (
    <div ref={pageRef} className="w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      {/* 1. FULL-BLEED CINEMATIC COOKING HERO — CENTER-ALIGNED */}
      <section className="hero-section relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden text-[#faf8f3]">
        <CinematicHeroReel
          activeIndex={heroIndex}
          onChangeIndex={setHeroIndex}
          paused={heroPaused}
        />

        {/* Top breathing space matching mobile top bar */}
        <div className="h-[var(--topbar-h)] lg:h-8 shrink-0" aria-hidden="true" />

        {/* Center-Aligned Gigantic Editorial Typography */}
        <div className="relative z-10 ed-container my-auto py-16 md:py-20 text-center flex flex-col items-center">
          <p className="hero-fade inline-flex items-center gap-2.5 text-[0.875rem] font-medium text-[#f0c47a] mb-6">
            <WhiskIcon className="w-4 h-4" />
            <span>Whiskit! Interactive Digital Cookbook</span>
          </p>

          <h1 className="font-display font-medium tracking-[-0.038em] leading-[0.94] text-[clamp(3.3rem,8.4vw,7.4rem)] text-[#faf8f3] max-w-[14ch]">
            <span className="block overflow-hidden">
              <span className="hero-line block">Cook with</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block">
                curiosity &amp; <span className="italic text-[#f0c47a]">craft.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-7 text-[1.08rem] md:text-[1.18rem] leading-[1.68] text-[#f2ece0]/90 max-w-[46ch]">
            An interactive digital cookbook of global dishes, kitchen stories, and thoughtful tools built to make every meal worth sharing.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-5">
            <NavLink to="/recipes" className="btn-light">
              <span>Explore the Cookbook</span>
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
            </NavLink>
            <a
              href="#chapter-01"
              className="ed-link text-[0.95rem] font-semibold text-[#faf8f3] hover:text-[#f0c47a] transition-colors"
            >
              <span>Read Chapter 01</span>
            </a>
          </div>
        </div>

        {/* Minimal Bottom Cinematography Controls & Scroll Cue */}
        <div className="relative z-10 ed-container pb-7 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[0.8125rem] text-[#f2ece0]/85">
          <a
            href="#chapter-01"
            className="inline-flex items-center gap-2 hover:text-[#f0c47a] transition-colors"
          >
            <ArrowDown className="w-4 h-4 text-[#f0c47a]" aria-hidden="true" />
            <span>Turn to Chapter 01</span>
          </a>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-display italic text-[#f2ece0]/80">
              {activeFrame.caption}
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Choose scene">
              {heroCinemaFrames.map((frame, i) => (
                <button
                  key={frame.src}
                  type="button"
                  onClick={() => setHeroIndex(i)}
                  aria-label={`Show ${frame.caption}`}
                  aria-pressed={i === heroIndex}
                  className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                    i === heroIndex
                      ? 'w-7 bg-[#f0c47a]'
                      : 'w-3 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setHeroPaused((p) => !p)}
              aria-label={heroPaused ? 'Play ambient reel' : 'Pause ambient reel'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-white/30 text-[#faf8f3] hover:bg-white/15 transition-colors cursor-pointer"
            >
              {heroPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL CULINARY STYLE RIBBON */}
      <div
        className="ed-marquee-wrap bg-[var(--surface)] border-y border-[var(--border)] py-5 overflow-hidden"
        aria-label="Culinary styles featured in Whiskit!"
      >
        <div className="ed-marquee-track items-center">
          {[...MARQUEE_STYLES, ...MARQUEE_STYLES].map((styleName, i) => (
            <button
              key={`${styleName}-${i}`}
              type="button"
              onClick={() => handleBrowseCategory('All')}
              className="inline-flex items-center gap-7 px-4 text-[0.98rem] font-display italic text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{styleName}</span>
              <span className="text-[var(--border-strong)] not-italic" aria-hidden="true">
                ·
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. CHAPTER 01 — PREFACE & LAYERED KITCHEN CRAFT */}
      <section
        id="chapter-01"
        className="story-composition bg-[var(--bg)] paper-grain py-20 md:py-32 border-b border-[var(--border)]"
      >
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Layered printed-cookbook plate composition */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16 pr-4 sm:pr-12">
            <div className="ed-mask-reveal overflow-hidden rounded-[3px] aspect-[3/4] bg-[var(--surface)] max-w-[450px]">
              <img
                src={cookbookCoverImage}
                alt="Mortar and pestle surrounded by star anise, dried chilies, rosemary, olive leaves, and flaky salt on warm limestone"
                className="ed-parallax-slow w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="ed-layer-float hidden sm:block absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--surface-pure)] border-[6px] border-[var(--bg)] shadow-[0_14px_38px_rgba(41,40,32,0.14)]">
              <img
                src={editorialPrepImage}
                alt="Fresh heirloom tomatoes, basil, sage, olive oil, and flaky sea salt prepared on a counter"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Editorial prose with classic drop cap */}
          <div className="lg:col-span-6 space-y-7 ed-reveal">
            <div className="flex items-center gap-3 text-[var(--accent)]">
              <SteamWispIcon className="w-5 h-6" />
              <span className="text-[0.875rem] font-semibold">
                Chapter 01 — Preface
              </span>
            </div>

            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2.2rem,4vw,3.4rem)]">
              A kitchen book designed to be opened, stained, and shared.
            </h2>

            <p className="text-[1.0625rem] leading-[1.8] text-[var(--ink-secondary)] max-w-[54ch] first-letter:font-display first-letter:text-[3.4rem] first-letter:float-left first-letter:leading-[0.84] first-letter:mr-3 first-letter:mt-1 first-letter:text-[var(--accent)]">
              From aromatic street-food stalls across South Asia to quiet neighbourhood bakeries in Europe, Whiskit! gathers dependable recipes, fascinating dish histories, and practical cooking tools into one calm digital volume.
            </p>

            <p className="text-[1.02rem] leading-[1.74] text-[var(--ink-secondary)] max-w-[54ch]">
              Whether you want a dependable weeknight supper or a slow Sunday project, every spread keeps ingredients, scaling, timers, and instructions effortlessly readable.
            </p>

            <div className="pt-5 border-t border-[var(--border-strong)] grid grid-cols-3 gap-6 max-w-md">
              <div>
                <span className="font-display text-[2rem] font-medium tabular-nums block leading-none">
                  {categories.length || 14}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  Recipe chapters
                </span>
              </div>
              <div>
                <span className="font-display text-[2rem] font-medium tabular-nums block leading-none">
                  {areas.length || 28}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  World cuisines
                </span>
              </div>
              <div>
                <span className="font-display text-[2rem] font-medium tabular-nums block leading-none">
                  {dishesFactsData.length}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1.5 block">
                  Archived classics
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <NavLink to="/about" className="btn-secondary">
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
              </NavLink>
              <button
                type="button"
                onClick={handleSurpriseMe}
                disabled={findingRandom}
                className="ed-link text-[0.9375rem] font-semibold text-[var(--accent)] hover:text-[var(--ink)] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
                <span>{findingRandom ? 'Picking a page…' : 'Open a Random Recipe'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER 02 — FEATURED RECIPE SPREADS (ASYMMETRIC EDITORIAL) */}
      <section className="bg-[var(--surface)] py-20 md:py-32 border-b border-[var(--border)]">
        <div className="ed-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border-strong)] ed-reveal">
            <div>
              <p className="text-[0.875rem] font-semibold text-[var(--accent)] mb-3">
                Chapter 02 — Featured Plates
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.06] text-[clamp(2.1rem,4.2vw,3.5rem)]">
                Three signature dishes worth turning to.
              </h2>
            </div>
            <NavLink
              to="/recipes"
              className="ed-link text-[0.95rem] font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors self-start md:self-auto"
            >
              <span>Browse full recipe index</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="divide-y divide-[var(--border-strong)]">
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
                      <div className="ed-mask-reveal overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--bg)]">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          loading="lazy"
                          className="ed-parallax-slow w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </NavLink>
                    <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
                      Plate 0{idx + 1} — {dish.name}, {dish.origin}
                    </figcaption>
                  </figure>

                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <p className="text-[0.875rem] font-medium text-[var(--ink-muted)] tabular-nums">
                      <span className="font-display italic text-[var(--accent)]">
                        0{idx + 1}.
                      </span>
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
                        className="btn-primary"
                      >
                        <span>Open Recipe Spread</span>
                        <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                      </NavLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CHAPTER 03 — PRINTED INDEX BY CATEGORY & WORLD CUISINE */}
      <section className="bg-[var(--bg)] paper-grain py-20 md:py-28 border-b border-[var(--border)]">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-5 ed-reveal">
            <p className="text-[0.875rem] font-semibold text-[var(--olive-deep)]">
              Chapter 03 — The Index
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2rem,3.4vw,2.9rem)]">
              Explore by dish chapter or regional kitchen.
            </h2>
            <p className="text-[1.02rem] leading-[1.72] text-[var(--ink-secondary)] max-w-[42ch]">
              Select any category or cuisine to pull live recipes directly from TheMealDB archive and open their full preparation spread.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-12 ed-reveal">
            <div>
              <h3 className="font-display italic text-[1.15rem] text-[var(--ink)] pb-3 border-b border-[var(--border-strong)]">
                Categories
              </h3>
              <ul className="divide-y divide-[var(--border)]">
                {displayCategories.map((cat, idx) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleBrowseCategory(cat)}
                      className="group w-full py-3 flex items-center justify-between text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[0.75rem] text-[var(--ink-muted)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[1.15rem] font-medium">{cat}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display italic text-[1.15rem] text-[var(--ink)] pb-3 border-b border-[var(--border-strong)]">
                World Cuisines
              </h3>
              <ul className="divide-y divide-[var(--border)]">
                {displayAreas.map((area, idx) => (
                  <li key={area}>
                    <button
                      type="button"
                      onClick={() => handleBrowseArea(area)}
                      className="group w-full py-3 flex items-center justify-between text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[0.75rem] text-[var(--ink-muted)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[1.15rem] font-medium">{area}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CHAPTER 04 — KITCHEN ALMANAC */}
      <section className="bg-[var(--surface)] py-20 md:py-28 border-b border-[var(--border)]">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5 ed-reveal">
            <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
              Chapter 04 — Margin Notes
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,3.2vw,2.75rem)]">
              Short stories from culinary history.
            </h2>
            <p className="text-[0.98rem] leading-[1.7] text-[var(--ink-secondary)]">
              Memorable footnotes on the grains, sauces, spices, and traditions we cook with every day.
            </p>
            <div className="pt-2">
              <NavLink
                to="/about#archive"
                className="ed-link text-[0.9375rem] font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Open 10-dish world archive</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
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

      {/* 7. CLOSING INVITATION */}
      <section className="bg-[var(--bg)] paper-grain py-24 md:py-32">
        <div className="ed-container ed-reveal text-center max-w-3xl mx-auto space-y-7">
          <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
            Ready to Cook
          </p>
          <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[clamp(2.5rem,5.2vw,4.5rem)]">
            Open a page and start{' '}
            <span className="italic text-[var(--accent)]">cooking.</span>
          </h2>
          <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[48ch] mx-auto">
            Browse full categories, filter by world cuisine, scale ingredients, follow distraction-free Cook Mode, and keep your favorite recipes bookmarked.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <NavLink to="/recipes" className="btn-accent">
              <span>Browse All Recipes</span>
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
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