import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiChevronDown,
  FiChevronUp,
  FiRotateCw,
} from 'react-icons/fi';
import WhiskCanvas from '../components/three/WhiskCanvas';
import { FINISH_PRESETS } from '../three/createWhiskScene';
import { curatedHighlights, editorialCraftImage } from '../services/editorialAssets';
import factsData from '../api/facts.json';

gsap.registerPlugin(ScrollTrigger);

const FINISH_LIST = Object.values(FINISH_PRESETS);

const CHAPTERS = [
  { id: 'hero', label: 'Intro' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'story', label: 'About' },
  { id: 'showcase', label: 'Craft 3D' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'closing', label: 'Explore' },
];

const Home = memo(() => {
  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const explodeRef = useRef(0);
  const orbitYawRef = useRef(0);
  const dragStateRef = useRef({ active: false, lastX: 0 });

  const [finish, setFinish] = useState('brass');
  const [explode, setExplode] = useState(0);
  const [dockOpen, setDockOpen] = useState(true);
  const [activeChapter, setActiveChapter] = useState('hero');

  const handleExplodeChange = useCallback((e) => {
    const val = parseFloat(e.target.value);
    setExplode(val);
    explodeRef.current = val;
  }, []);

  const handleResetView = useCallback(() => {
    setExplode(0);
    explodeRef.current = 0;
    orbitYawRef.current = 0;
    setFinish('brass');
  }, []);

  const jumpToChapter = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Keyboard shortcuts for interactive 3D showcase: H toggle controls, R reset view
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'h' || e.key === 'H') {
        setDockOpen((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        handleResetView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleResetView]);

  // Gentle pointer parallax across viewport + horizontal drag orbit on showcase
  useEffect(() => {
    const onPointerMove = (e) => {
      if (dragStateRef.current.active) {
        const dx = e.clientX - dragStateRef.current.lastX;
        dragStateRef.current.lastX = e.clientX;
        orbitYawRef.current += dx * 0.01;
      }
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onPointerUp = () => {
      dragStateRef.current.active = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleShowcasePointerDown = useCallback((e) => {
    if (e.target.closest('button, input, a')) return;
    dragStateRef.current.active = true;
    dragStateRef.current.lastX = e.clientX;
  }, []);

  // GSAP ScrollTrigger choreography synchronized with persistent 3D whisk
  useEffect(() => {
    const container = pageRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Master scroll progress mapped to 3D choreography + hairline top bar
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      // Active chapter indicator tracking
      CHAPTERS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveChapter(id),
          onEnterBack: () => setActiveChapter(id),
        });
      });

      if (prefersReducedMotion) return;

      // Hero entrance stagger
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Section scroll-linked reveals
      gsap.utils.toArray('.scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Editorial clip-path reveal on highlight photography frames
      gsap.utils.toArray('.clip-reveal').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(7% 0% 7% 0% round 6px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 6px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              end: 'top 42%',
              scrub: 0.5,
            },
          }
        );
      });

      // Subtle parallax shift on editorial photography
      gsap.utils.toArray('.parallax-media').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const onDarkChapter =
    activeChapter === 'hero' ||
    activeChapter === 'philosophy' ||
    activeChapter === 'showcase' ||
    activeChapter === 'closing';

  return (
    <div ref={pageRef} className="relative w-full overflow-x-clip">
      {/* Ultra-thin scroll progress hairline anchored cleanly beneath top bar */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] left-0 right-0 h-[2px] z-[60] pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[var(--saffron)] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Quiet minimal chapter navigation rail (desktop only) */}
      <nav
        aria-label="Page chapters"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {CHAPTERS.map((chapter, idx) => {
          const isActive = activeChapter === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpToChapter(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5 py-0.5 transition-opacity"
            >
              <span
                className={`text-[0.7rem] font-medium tracking-[0.04em] tabular-nums transition-opacity ${
                  isActive
                    ? onDarkChapter
                      ? 'opacity-100 text-[#ff9e44]'
                      : 'opacity-100 text-[var(--saffron-deep)]'
                    : onDarkChapter
                    ? 'opacity-0 group-hover:opacity-80 text-[#d8cfc2]'
                    : 'opacity-0 group-hover:opacity-80 text-[var(--ink-muted)]'
                }`}
              >
                0{idx + 1} · {chapter.label}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive
                    ? onDarkChapter
                      ? 'w-7 bg-[#ff9e44]'
                      : 'w-7 bg-[var(--saffron-deep)]'
                    : onDarkChapter
                    ? 'w-3 bg-white/30 group-hover:w-5 group-hover:bg-white/70'
                    : 'w-3 bg-black/25 group-hover:w-5 group-hover:bg-black/60'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </nav>

      {/* Persistent Scroll-Driven 3D Layer */}
      <WhiskCanvas
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        explodeRef={explodeRef}
        orbitYawRef={orbitYawRef}
        finish={finish}
        className="fixed inset-0 w-full h-screen z-[5]"
      />

      {/* SECTION A — HERO EXPERIENCE */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between bg-[var(--stage)] text-[var(--stage-ink)] pt-[104px] pb-10"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 45%, rgba(255, 140, 26, 0.14) 0%, rgba(18, 16, 13, 0) 56%)',
          }}
        />

        <div className="editorial-container relative z-10 my-auto py-12 lg:py-16">
          <div className="max-w-[700px]">
            <p className="hero-reveal text-[0.875rem] font-medium tracking-[0.04em] text-[#ff9e44] mb-5">
              WhiskIt Culinary Journal
            </p>
            <h1 className="hero-reveal font-display font-medium tracking-[-0.03em] leading-[1.03] text-[clamp(2.85rem,6.4vw,5.5rem)] text-[var(--stage-ink)]">
              Every dish starts with <span className="italic text-[#ff9a35]">craft.</span>
            </h1>
            <p className="hero-reveal mt-7 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.6] text-[var(--stage-muted)] max-w-[46ch]">
              World-class recipes at your fingertips. Fast, flavorful, and foolproof—turn every meal into a centerpiece worth sharing.
            </p>
            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
              <NavLink to="/recipes" className="editorial-btn-primary">
                <span>Find a Recipe</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
              <a href="#story" className="editorial-btn-stage-secondary">
                <span>Read Our Story</span>
              </a>
            </div>
          </div>
        </div>

        <div className="editorial-container relative z-10 flex items-center justify-between gap-4 border-t border-[var(--stage-hairline)] pt-5 text-[0.875rem] text-[var(--stage-muted)]">
          <span className="inline-flex items-center gap-2">
            <FiArrowDown className="w-4 h-4 text-[#ff9e44]" aria-hidden="true" />
            <span>Scroll to move through the collection</span>
          </span>
          <span className="hidden sm:inline tabular-nums">Global Recipes · Curated Facts</span>
        </div>
      </section>

      {/* SECTION B — VISUAL TRANSITION */}
      <section
        id="philosophy"
        className="relative min-h-[78vh] flex items-center bg-[#181410] text-[var(--stage-ink)] py-24 border-t border-[var(--stage-hairline)]"
      >
        <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
          <div className="lg:col-span-7 space-y-6 scroll-reveal">
            <p className="text-[0.875rem] font-medium text-[#ff9e44]">01. Philosophy</p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(2.1rem,4.4vw,3.6rem)]">
              Food is more than sustenance. It is culture, rhythm, and curiosity.
            </h2>
            <p className="text-[1.0625rem] leading-[1.7] text-[var(--stage-muted)] max-w-[54ch]">
              From bustling street food stalls across Asia to quiet neighbourhood bakeries in Europe, every dish carries a story worth cooking at home.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION C — MAIN STORYTELLING (WARM ALABASTER) */}
      <section
        id="story"
        className="relative z-20 bg-[var(--canvas)] text-[var(--ink)] py-24 md:py-32"
      >
        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 scroll-reveal">
              <div className="clip-reveal relative overflow-hidden rounded-[6px] aspect-[16/10] lg:h-full lg:aspect-auto bg-[var(--surface)]">
                <img
                  src={editorialCraftImage}
                  alt="Artisan chef workbench with saffron, star anise, sage leaves, and handmade stoneware bowl"
                  className="parallax-media w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-10 scroll-reveal">
              <div className="space-y-6">
                <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)]">
                  02. About WhiskIt
                </p>
                <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.12] text-[clamp(2rem,3.4vw,2.9rem)]">
                  Built for home cooks and seasoned chefs alike.
                </h2>
                <p className="text-[1.02rem] leading-[1.7] text-[var(--ink-muted)]">
                  Our mission is to bring the joy of cooking into every kitchen—pairing clear, tested recipes with fascinating culinary facts and highlights from around the globe.
                </p>
                <p className="text-[1.02rem] leading-[1.7] text-[var(--ink-muted)]">
                  Whether you are reaching for a quick weeknight supper or planning an unhurried weekend feast, WhiskIt guides you through every step with clarity and confidence.
                </p>
              </div>

              <div className="border-t border-[var(--hairline)] pt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6 text-[0.9375rem]">
                  <div>
                    <span className="font-display text-[1.75rem] font-medium tabular-nums block leading-none">
                      350+
                    </span>
                    <span className="text-[0.8125rem] text-[var(--ink-muted)]">Italian pasta shapes</span>
                  </div>
                  <div className="w-px h-9 bg-[var(--hairline)]" aria-hidden="true" />
                  <div>
                    <span className="font-display text-[1.75rem] font-medium tabular-nums block leading-none">
                      14
                    </span>
                    <span className="text-[0.8125rem] text-[var(--ink-muted)]">Recipe categories</span>
                  </div>
                </div>
                <NavLink
                  to="/about"
                  className="nav-link-editorial text-[0.9375rem] font-semibold text-[var(--ink)] inline-flex items-center gap-1.5"
                >
                  <span>Full Story</span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — INTERACTIVE 3D CRAFT SHOWCASE */}
      <section
        id="showcase"
        onPointerDown={handleShowcasePointerDown}
        className="showcase-section relative min-h-screen flex flex-col justify-between bg-[var(--stage)] text-[var(--stage-ink)] py-24 cursor-grab active:cursor-grabbing select-none"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(255, 140, 26, 0.16) 0%, rgba(18, 16, 13, 0) 52%)',
          }}
        />

        <div className="editorial-container relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-lg scroll-reveal">
            <p className="text-[0.875rem] font-medium text-[#ff9e44] mb-3">
              03. The Atelier Whisk
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2rem,4vw,3.4rem)]">
              Inspect the craft behind every emulsion.
            </h2>
          </div>
          <p className="text-[0.9375rem] text-[var(--stage-muted)] max-w-xs scroll-reveal">
            Drag horizontally to rotate 360°. Press <span className="text-[var(--stage-ink)] font-medium">H</span> to hide controls or <span className="text-[var(--stage-ink)] font-medium">R</span> to reset.
          </p>
        </div>

        {/* Center viewport stays 100% open and unobstructed for the 3D Whisk */}
        <div className="flex-1 min-h-[38vh]" aria-hidden="true" />

        {/* Unified Collapsible Bottom Control Dock (solid dark surface, zero backdrop-blur) */}
        <div className="relative z-20 mx-auto w-[min(780px,92vw)]">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setDockOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-1.5 text-[0.8125rem] font-medium text-[#d8cfc2] bg-[#1e1a16] border border-b-0 border-[var(--stage-hairline)] rounded-t-lg hover:text-white transition-colors"
            >
              <span>{dockOpen ? 'Hide Controls' : 'Show Controls'}</span>
              {dockOpen ? (
                <FiChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <FiChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {dockOpen && (
            <div className="bg-[#1b1713] border border-[var(--stage-hairline)] rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              {/* Material finishes */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[0.8125rem] text-[var(--stage-muted)] mr-1.5">Finish</span>
                {FINISH_LIST.map((preset) => {
                  const active = finish === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setFinish(preset.id)}
                      title={preset.label}
                      aria-label={`Select ${preset.label} finish`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.8125rem] font-medium border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#ff9a35] bg-[#2a231b] text-white'
                          : 'border-[var(--stage-hairline)] text-[#c9bfb0] hover:border-white/35'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-white/25"
                        style={{ backgroundColor: preset.swatch }}
                        aria-hidden="true"
                      />
                      <span className="hidden md:inline">{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Exploded view slider */}
              <div className="flex items-center gap-3 flex-1 sm:max-w-[240px]">
                <label
                  htmlFor="explode-range"
                  className="text-[0.8125rem] text-[var(--stage-muted)] whitespace-nowrap"
                >
                  Explode
                </label>
                <input
                  id="explode-range"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={explode}
                  onChange={handleExplodeChange}
                  className="w-full accent-[#ff8c1a] cursor-pointer"
                />
                <span className="text-[0.8125rem] tabular-nums text-[#e6dfd3] w-9 text-right">
                  {Math.round(explode * 100)}%
                </span>
              </div>

              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D view"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-[0.8125rem] font-medium text-[#d8cfc2] border border-[var(--stage-hairline)] hover:text-white hover:border-white/35 transition-colors self-start sm:self-auto whitespace-nowrap"
              >
                <FiRotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION E — GLOBAL CULINARY HIGHLIGHTS & FACTS GALLERY */}
      <section
        id="highlights"
        className="relative z-20 bg-[var(--canvas)] text-[var(--ink)] py-24 md:py-32"
      >
        <div className="editorial-container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[var(--hairline)] scroll-reveal">
            <div>
              <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)] mb-3">
                04. Global Highlights
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(2.1rem,4.2vw,3.5rem)]">
                Dishes that define their tables.
              </h2>
            </div>
            <NavLink
              to="/recipes"
              className="nav-link-editorial text-[0.9375rem] font-semibold inline-flex items-center gap-1.5 text-[var(--ink)] self-start md:self-auto"
            >
              <span>Browse full recipe index</span>
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </NavLink>
          </div>

          {/* Asymmetrical Editorial Dish Showcase */}
          <div className="divide-y divide-[var(--hairline)]">
            {curatedHighlights.map((dish, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={dish.name}
                  className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center scroll-reveal"
                >
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="clip-reveal relative overflow-hidden rounded-[6px] aspect-[4/3] bg-[var(--surface)]">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="parallax-media w-full h-full object-cover transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <p className="text-[0.875rem] text-[var(--ink-muted)] tabular-nums">
                      <span>0{index + 1}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{dish.origin}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{dish.category}</span>
                    </p>
                    <h3 className="font-display font-medium tracking-[-0.02em] leading-[1.1] text-[clamp(2rem,3.4vw,2.85rem)]">
                      {dish.name}
                    </h3>
                    <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-muted)] max-w-[40ch]">
                      {dish.highlight}
                    </p>
                    <div className="pt-2">
                      <NavLink
                        to={`/recipes/${encodeURIComponent(dish.name)}`}
                        className="editorial-btn-secondary"
                      >
                        <span>Explore Recipe</span>
                        <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                      </NavLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Fascinating Food Facts — Hairline Editorial Index */}
          <div className="pt-20 md:pt-28 border-t border-[var(--hairline-strong)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4 scroll-reveal">
                <p className="text-[0.875rem] font-medium text-[var(--sage)] mb-3">
                  05. Did You Know?
                </p>
                <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(1.9rem,3vw,2.6rem)]">
                  Fascinating notes from culinary history.
                </h2>
              </div>

              <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)] lg:border-t-0">
                {factsData.map((item) => (
                  <div
                    key={item.id}
                    className="py-6 grid grid-cols-12 gap-4 items-baseline scroll-reveal"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-[1.125rem] font-medium text-[var(--saffron-deep)] tabular-nums">
                      0{item.id}
                    </span>
                    <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.65] text-[var(--ink)]">
                      {item.fact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — FINAL EXPERIENCE (DARK ESPRESSO STAGE) */}
      <section
        id="closing"
        className="relative min-h-[82vh] flex items-center bg-[var(--stage)] text-[var(--stage-ink)] py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 50%, rgba(255, 140, 26, 0.16) 0%, rgba(18, 16, 13, 0) 54%)',
          }}
        />
        <div className="editorial-container relative z-10">
          <div className="max-w-[640px] space-y-7 scroll-reveal">
            <p className="text-[0.875rem] font-medium text-[#ff9e44]">
              Ready to Cook
            </p>
            <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[clamp(2.6rem,5.4vw,4.75rem)]">
              Bring global flavor to your table tonight.
            </h2>
            <p className="text-[1.0625rem] leading-[1.7] text-[var(--stage-muted)] max-w-[46ch]">
              Search dishes by ingredient, filter across cuisines, and save your own kitchen notes on every recipe.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <NavLink to="/recipes" className="editorial-btn-primary">
                <span>Browse All Recipes</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </NavLink>
              <NavLink to="/contact" className="editorial-btn-stage-secondary">
                <span>Contact WhiskIt</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default Home;