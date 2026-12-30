import { memo, useContext, useEffect, useMemo, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCheck,
  FiCopy,
  FiExternalLink,
  FiPlay,
  FiPrinter,
  FiShare2,
} from 'react-icons/fi';
import Loader from '../UI/Loader';
import { RecipeContext } from '../../services/RecipeContext';

const COOKING_TIPS = [
  'Prep all ingredients before heating the pan.',
  'Read instructions completely from start to finish first.',
  'Taste and adjust seasoning throughout cooking.',
];

const MealDetails = memo(() => {
  const { id } = useParams();
  const decodedId = useMemo(() => {
    try {
      return decodeURIComponent(id || '');
    } catch {
      return id || '';
    }
  }, [id]);

  const { state, isPending, fetchRecipeByName } = useContext(RecipeContext);
  const { recipe, isDetailLoading, error } = state;

  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (decodedId) {
      fetchRecipeByName(decodedId);
      setCheckedItems({});
      setImgError(false);
      try {
        const saved = localStorage.getItem(`whiskit_note_${decodedId}`);
        setNote(saved || '');
      } catch {
        setNote('');
      }
    }
  }, [decodedId, fetchRecipeByName]);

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
        // user dismissed share dialog
      }
    } else {
      handleCopyLink();
    }
  };

  if (isPending || isDetailLoading) {
    return (
      <div className="pt-[72px] min-h-screen bg-[var(--canvas)]">
        <Loader />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="pt-[72px] min-h-[75vh] bg-[var(--canvas)] flex items-center justify-center px-6">
        <div className="text-center max-w-md space-y-5">
          <h1 className="font-display text-[2.25rem] font-medium">Recipe not found</h1>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            {error || `We could not find a detailed recipe matching "${decodedId}".`}
          </p>
          <NavLink to="/recipes" className="editorial-btn-primary">
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Recipes</span>
          </NavLink>
        </div>
      </div>
    );
  }

  const {
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
    strTags,
    strInstructions,
    strYoutube,
    strSource,
  } = recipe;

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

  return (
    <article className="pt-[72px] bg-[var(--canvas)] text-[var(--ink)]">
      {/* Top breadcrumb bar */}
      <div className="border-b border-[var(--hairline)] no-print">
        <div className="editorial-container py-5 flex flex-wrap items-center justify-between gap-4">
          <NavLink
            to="/recipes"
            className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Recipes</span>
          </NavLink>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--hairline-strong)] hover:border-[var(--ink)] transition-colors"
            >
              <FiShare2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--hairline-strong)] hover:border-[var(--ink)] transition-colors"
            >
              {copied ? (
                <FiCheck className="w-3.5 h-3.5 text-[var(--sage)]" aria-hidden="true" />
              ) : (
                <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[0.875rem] font-medium border border-[var(--hairline-strong)] hover:border-[var(--ink)] transition-colors"
            >
              <FiPrinter className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Hero Split */}
      <section className="py-12 md:py-20 border-b border-[var(--hairline)]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[6px] aspect-[4/3] lg:h-full lg:aspect-auto bg-[var(--surface)]">
              {!imgError && strMealThumb ? (
                <img
                  src={strMealThumb}
                  alt={strMeal}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[var(--surface)]">
                  <span className="font-display text-[1.75rem] text-[var(--ink-muted)]">
                    {strMeal}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="text-[0.875rem] text-[var(--ink-muted)]">
                <span>{strArea}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{strCategory}</span>
              </p>

              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2.25rem,4.5vw,3.75rem)]">
                {strMeal}
              </h1>

              {tagList.length > 0 && (
                <p className="text-[0.9375rem] text-[var(--saffron-deep)]">
                  {tagList.join(' · ')}
                </p>
              )}

              <div className="pt-4 flex flex-wrap items-center gap-3 no-print">
                {strYoutube && (
                  <a
                    href={strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-btn-primary"
                  >
                    <FiPlay className="w-4 h-4" aria-hidden="true" />
                    <span>Watch Tutorial</span>
                  </a>
                )}
                {strSource && (
                  <a
                    href={strSource}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-btn-secondary"
                  >
                    <span>Original Source</span>
                    <FiExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Quiet Quick Info strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--hairline)] pt-6">
              <div>
                <span className="font-display text-[1.75rem] font-medium tabular-nums block leading-none">
                  {ingredients.length}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1 block">
                  Ingredients
                </span>
              </div>
              <div>
                <span className="font-display text-[1.25rem] font-medium block leading-snug truncate">
                  {strCategory}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1 block">
                  Category
                </span>
              </div>
              <div>
                <span className="font-display text-[1.25rem] font-medium block leading-snug truncate">
                  {strArea}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1 block">
                  Origin
                </span>
              </div>
              <div>
                <span className="font-display text-[1.25rem] font-medium block leading-snug">
                  {strYoutube ? 'Available' : 'Text only'}
                </span>
                <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-1 block">
                  Video Guide
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Ingredients + Instructions + Notes */}
      <section className="py-16 md:py-24">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Ingredients Checklist */}
          <div className="lg:col-span-4 space-y-10">
            <div className="space-y-5">
              <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.02em]">
                Ingredients
              </h2>
              <ul className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
                {ingredients.map((item, idx) => {
                  const done = !!checkedItems[idx];
                  return (
                    <li key={`${item.name}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => toggleIngredient(idx)}
                        className="w-full py-3.5 flex items-baseline gap-3 text-left transition-colors hover:text-[var(--saffron-deep)]"
                      >
                        <span
                          className={`mt-1 w-4 h-4 rounded-[4px] border shrink-0 inline-flex items-center justify-center transition-colors ${
                            done
                              ? 'bg-[var(--sage)] border-[var(--sage)] text-white'
                              : 'border-[var(--hairline-strong)]'
                          }`}
                          aria-hidden="true"
                        >
                          {done && <FiCheck className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-[0.95rem] leading-snug ${
                            done ? 'line-through text-[var(--ink-subtle)]' : 'text-[var(--ink)]'
                          }`}
                        >
                          {item.measure && (
                            <span className="font-semibold mr-1.5 tabular-nums">
                              {item.measure}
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

            {/* Cooking Tips */}
            <div className="space-y-4">
              <h3 className="font-display text-[1.3rem] font-medium">Cooking Tips</h3>
              <ul className="space-y-2.5 text-[0.9375rem] text-[var(--ink-muted)] leading-relaxed">
                {COOKING_TIPS.map((tip, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[var(--saffron-deep)] font-semibold tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Personal Kitchen Notes (persisted locally per recipe) */}
            <div className="space-y-3 no-print">
              <label
                htmlFor="kitchen-notes"
                className="font-display text-[1.3rem] font-medium block"
              >
                Kitchen Notes
              </label>
              <textarea
                id="kitchen-notes"
                rows={4}
                value={note}
                onChange={handleNoteChange}
                placeholder="Write down adjustments, spice tweaks, or serving notes…"
                className="w-full rounded-[6px] bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] p-4 text-[0.95rem] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--saffron-deep)] focus:outline-none transition-colors resize-y"
              />
            </div>
          </div>

          {/* Method / Instructions */}
          <div className="lg:col-span-8 lg:pl-8 space-y-6">
            <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.02em]">
              Preparation
            </h2>
            <div className="space-y-6 max-w-[65ch]">
              {paragraphs.map((step, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 gap-4 pb-6 border-b border-[var(--hairline)] last:border-b-0"
                >
                  <span className="col-span-2 sm:col-span-1 font-display text-[1.15rem] font-medium text-[var(--saffron-deep)] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.78] text-[var(--ink)]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
});

export default MealDetails;