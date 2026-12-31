import { memo, useContext, useEffect, useMemo, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiBookmark,
  FiCheck,
  FiClock,
  FiCopy,
  FiExternalLink,
  FiPause,
  FiPlay,
  FiPrinter,
  FiRotateCcw,
  FiShare2,
} from 'react-icons/fi';
import Loader from '../UI/Loader';
import MealCard from '../UI/MealCard';
import { RecipeContext } from '../../services/RecipeContext';

const SCALE_OPTIONS = [0.5, 1, 1.5, 2];
const TIMER_PRESETS = [
  { label: '5m', seconds: 300 },
  { label: '10m', seconds: 600 },
  { label: '15m', seconds: 900 },
  { label: '20m', seconds: 1200 },
];

const COOKING_TIPS = [
  'Prep and measure ingredients before heating your pan.',
  'Read every instruction step through once before starting.',
  'Taste and adjust salt, acidity, and heat as you go.',
];

// Scale leading numeric or fraction quantities accurately without altering text units
function scaleMeasure(measureStr, factor) {
  if (!measureStr || factor === 1) return measureStr || '';
  const trimmed = measureStr.trim();
  const match = trimmed.match(/^(\d+)\s+(\d+)\/(\d+)(.*)$|^(\d+)\/(\d+)(.*)$|^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return trimmed;

  let value;
  let rest;
  if (match[1] !== undefined) {
    value = parseFloat(match[1]) + parseFloat(match[2]) / parseFloat(match[3]);
    rest = match[4];
  } else if (match[5] !== undefined) {
    value = parseFloat(match[5]) / parseFloat(match[6]);
    rest = match[7];
  } else {
    value = parseFloat(match[8]);
    rest = match[9];
  }

  if (!Number.isFinite(value)) return trimmed;
  const scaled = Math.round(value * factor * 100) / 100;
  const formatted = Number.isInteger(scaled) ? String(scaled) : String(scaled).replace(/\.0+$/, '');
  return `${formatted}${rest}`;
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const MealDetails = memo(() => {
  const { id } = useParams();
  const decodedId = useMemo(() => {
    try {
      return decodeURIComponent(id || '');
    } catch {
      return id || '';
    }
  }, [id]);

  const { state, isPending, fetchRecipeByName, isFavorite, toggleFavorite } =
    useContext(RecipeContext);
  const { recipe, isDetailLoading, error, recipes } = state;

  const [checkedItems, setCheckedItems] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState('');
  const [imgError, setImgError] = useState(false);

  // Built-in kitchen countdown timer
  const [timerSeconds, setTimerSeconds] = useState(600);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    if (decodedId) {
      fetchRecipeByName(decodedId);
      setCheckedItems({});
      setActiveStep(0);
      setScale(1);
      setImgError(false);
      setTimerRunning(false);
      setTimerDone(false);
      try {
        const saved = localStorage.getItem(`whiskit_note_${decodedId}`);
        setNote(saved || '');
      } catch {
        setNote('');
      }
    }
  }, [decodedId, fetchRecipeByName]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNote(val);
    try {
      localStorage.setItem(`whiskit_note_${decodedId}`, val);
    } catch {
      // ignore storage quota errors
    }
  };

  const toggleIngredient = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe?.strMeal || 'WhiskIt Recipe',
          url: window.location.href,
        });
      } catch {
        // user dismissed
      }
    } else {
      handleCopyLink();
    }
  };

  const handlePresetTimer = (seconds) => {
    setTimerRunning(false);
    setTimerDone(false);
    setTimerSeconds(seconds);
  };

  if (isPending || isDetailLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] py-16">
        <Loader label="Loading recipe…" />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-[75vh] bg-[var(--bg)] flex items-center justify-center px-6 py-16">
        <div className="text-center max-w-md space-y-5">
          <h1 className="font-display text-[2.25rem] font-medium">Recipe not found</h1>
          <p className="text-[var(--ink-secondary)] leading-relaxed">
            {error || `We could not find a detailed recipe matching "${decodedId}".`}
          </p>
          <NavLink to="/recipes" className="btn-primary">
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Recipes</span>
          </NavLink>
        </div>
      </div>
    );
  }

  const {
    idMeal,
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
    strTags,
    strInstructions,
    strYoutube,
    strSource,
  } = recipe;

  const saved = isFavorite(idMeal);

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        measure: (measure || '').trim(),
        name: ingredient.trim(),
      });
    }
  }

  const tagList = strTags
    ? strTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const paragraphs = (strInstructions || '')
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const related = recipes
    .filter((r) => r.idMeal !== idMeal && r.strCategory === strCategory)
    .slice(0, 4);
  const fallbackRelated =
    related.length > 0
      ? related
      : recipes.filter((r) => r.idMeal !== idMeal).slice(0, 4);

  return (
    <article className="bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Utility Ribbon */}
      <div className="border-b border-[var(--border)] no-print">
        <div className="ed-container py-4 flex flex-wrap items-center justify-between gap-4">
          <NavLink
            to="/recipes"
            className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Recipes</span>
          </NavLink>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavorite(recipe)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.875rem] font-medium border transition-colors cursor-pointer ${
                saved
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              <FiBookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--border-strong)] hover:border-[var(--ink)] transition-colors cursor-pointer"
            >
              <FiShare2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--border-strong)] hover:border-[var(--ink)] transition-colors cursor-pointer"
            >
              {copied ? (
                <FiCheck className="w-3.5 h-3.5 text-[var(--olive-deep)]" aria-hidden="true" />
              ) : (
                <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--border-strong)] hover:border-[var(--ink)] transition-colors cursor-pointer"
            >
              <FiPrinter className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Hero Split */}
      <section className="py-12 md:py-18 border-b border-[var(--border)]">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <figure className="lg:col-span-6 space-y-2.5">
            <div className="overflow-hidden rounded-[4px] aspect-[4/3] lg:h-full lg:aspect-auto bg-[var(--surface)]">
              {!imgError && strMealThumb ? (
                <img
                  src={strMealThumb}
                  alt={strMeal}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display text-[1.75rem] text-[var(--ink-secondary)]">
                    {strMeal}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
              Fig. 01 — {strMeal}, {strArea}
            </figcaption>
          </figure>

          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="text-[0.8125rem] font-semibold tracking-[0.1em] uppercase text-[var(--accent)]">
                <span>{strArea}</span>
                <span className="mx-2 text-[var(--border-strong)]" aria-hidden="true">·</span>
                <span>{strCategory}</span>
              </p>

              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(2.3rem,4.6vw,3.9rem)]">
                {strMeal}
              </h1>

              {tagList.length > 0 && (
                <p className="text-[0.95rem] text-[var(--ink-secondary)]">
                  {tagList.join(' · ')}
                </p>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-3 no-print">
                {strYoutube && (
                  <a
                    href={strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <FiPlay className="w-4 h-4" aria-hidden="true" />
                    <span>Watch Video Tutorial</span>
                  </a>
                )}
                {strSource && (
                  <a
                    href={strSource}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <span>Original Source</span>
                    <FiExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Metadata Grid */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border)] pt-6">
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Ingredients
                </dt>
                <dd className="font-display text-[1.6rem] font-medium tabular-nums mt-1">
                  {ingredients.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Category
                </dt>
                <dd className="font-display text-[1.2rem] font-medium mt-1 truncate">
                  {strCategory}
                </dd>
              </div>
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Origin
                </dt>
                <dd className="font-display text-[1.2rem] font-medium mt-1 truncate">
                  {strArea}
                </dd>
              </div>
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Video
                </dt>
                <dd className="font-display text-[1.2rem] font-medium mt-1">
                  {strYoutube ? 'Included' : 'Text only'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Main Content: Ingredients + Step Navigator + Timer + Notes */}
      <section className="py-16 md:py-24">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Left Column: Ingredients Scaling + Checklist + Kitchen Timer */}
          <div className="lg:col-span-4 space-y-10">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.02em]">
                  Ingredients
                </h2>
                <div
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] no-print"
                  role="group"
                  aria-label="Scale ingredient quantities"
                >
                  {SCALE_OPTIONS.map((factor) => (
                    <button
                      key={factor}
                      type="button"
                      onClick={() => setScale(factor)}
                      aria-pressed={scale === factor}
                      className={`px-2.5 py-1 rounded-full text-[0.75rem] font-semibold tabular-nums transition-colors cursor-pointer ${
                        scale === factor
                          ? 'bg-[var(--ink)] text-white'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {factor}×
                    </button>
                  ))}
                </div>
              </div>

              <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {ingredients.map((item, idx) => {
                  const done = !!checkedItems[idx];
                  const scaledMeasure = scaleMeasure(item.measure, scale);
                  return (
                    <li key={`${item.name}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => toggleIngredient(idx)}
                        className="w-full py-3.5 flex items-baseline gap-3 text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
                      >
                        <span
                          className={`mt-1 w-4 h-4 rounded-[3px] border shrink-0 inline-flex items-center justify-center transition-colors ${
                            done
                              ? 'bg-[var(--olive)] border-[var(--olive)] text-white'
                              : 'border-[var(--border-strong)]'
                          }`}
                          aria-hidden="true"
                        >
                          {done && <FiCheck className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-[0.95rem] leading-snug ${
                            done ? 'line-through text-[var(--ink-muted)]' : 'text-[var(--ink)]'
                          }`}
                        >
                          {scaledMeasure && (
                            <span className="font-semibold mr-1.5 tabular-nums">
                              {scaledMeasure}
                            </span>
                          )}
                          <span>{item.name}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Minimalist Built-In Kitchen Timer */}
            <div className="p-6 rounded-[4px] bg-[var(--surface)] border border-[var(--border)] space-y-4 no-print">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase text-[var(--ink-secondary)]">
                  <FiClock className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Kitchen Timer</span>
                </span>
                <div className="flex items-center gap-1">
                  {TIMER_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => handlePresetTimer(p.seconds)}
                      className="px-2 py-1 text-[0.75rem] font-medium rounded text-[var(--ink-secondary)] hover:bg-black/5 hover:text-[var(--ink)] tabular-nums cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span
                  className={`font-display text-[2.25rem] font-medium tabular-nums leading-none ${
                    timerDone ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {timerDone ? 'Done' : formatTime(timerSeconds)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTimerDone(false);
                      if (timerSeconds === 0) setTimerSeconds(600);
                      setTimerRunning((r) => !r);
                    }}
                    aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--ink)] text-white hover:bg-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {timerRunning ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePresetTimer(600)}
                    aria-label="Reset timer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-strong)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                  >
                    <FiRotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Cooking Tips */}
            <div className="space-y-3.5">
              <h3 className="font-display text-[1.25rem] font-medium">Cooking Notes</h3>
              <ul className="space-y-2.5 text-[0.9375rem] text-[var(--ink-secondary)] leading-relaxed">
                {COOKING_TIPS.map((tip, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-display italic text-[var(--accent)] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Personal Saved Notes */}
            <div className="space-y-2.5 no-print">
              <label
                htmlFor="kitchen-notes"
                className="font-display text-[1.25rem] font-medium block"
              >
                Your Kitchen Journal
              </label>
              <textarea
                id="kitchen-notes"
                rows={4}
                value={note}
                onChange={handleNoteChange}
                placeholder="Write down adjustments, spice tweaks, or serving notes…"
                className="w-full rounded-[4px] bg-[var(--surface-pure)] border border-[var(--border-strong)] p-4 text-[0.95rem] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-y"
              />
            </div>
          </div>

          {/* Right Column: Interactive Preparation Steps */}
          <div className="lg:col-span-8 lg:pl-8 space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
              <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.02em]">
                Preparation
              </h2>
              <span className="text-[0.8125rem] text-[var(--ink-muted)] tabular-nums no-print">
                Step {Math.min(activeStep + 1, paragraphs.length)} of {paragraphs.length} · Click any step to focus
              </span>
            </div>

            <div className="space-y-4 max-w-[68ch]">
              {paragraphs.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`w-full text-left grid grid-cols-12 gap-4 p-5 rounded-[4px] border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--surface)] border-[var(--border-strong)]'
                        : 'bg-transparent border-transparent hover:bg-[var(--surface)]/55'
                    }`}
                  >
                    <span
                      className={`col-span-2 sm:col-span-1 font-display italic text-[1.35rem] font-medium tabular-nums ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.8] text-[var(--ink)]">
                      {step}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Recipes */}
      {fallbackRelated.length > 0 && (
        <section className="py-16 md:py-24 bg-[var(--surface)] border-t border-[var(--border)] no-print">
          <div className="ed-container space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-strong)] pb-6">
              <div>
                <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)] mb-2">
                  Keep Cooking
                </p>
                <h2 className="font-display text-[2rem] font-medium tracking-[-0.02em]">
                  Related recipes
                </h2>
              </div>
              <NavLink
                to="/recipes"
                className="ed-link text-[0.9375rem] font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                <span>View all recipes</span>
              </NavLink>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {fallbackRelated.map((rel) => (
                <MealCard key={rel.idMeal} recipe={rel} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
});

export default MealDetails;