import { memo, useContext, useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, History, Shuffle } from 'lucide-react';
import Loader from '../components/UI/Loader';
import MealCard from '../components/UI/MealCard';
import SearchFilter from '../components/UI/SearchFilter';
import { RecipeContext } from '../services/RecipeContext';

const Recipes = memo(() => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const viewMode = searchParams.get('view') === 'saved' ? 'saved' : 'all';
  const [findingRandom, setFindingRandom] = useState(false);

  const {
    state,
    isPending,
    filteredRecipes,
    handleSearchedMeal,
    handleCategorySelect,
    fetchRecipes,
    fetchRandomRecipe,
    isFavorite,
    toggleFavorite,
  } = useContext(RecipeContext);
  const {
    isLoading,
    error,
    hasSearched,
    selectedCategory,
    selectedArea,
    favorites,
    recent,
  } = state;

  const displayedRecipes = viewMode === 'saved' ? favorites : filteredRecipes;
  const showLeadSpread = viewMode === 'all' && displayedRecipes.length >= 4 && !hasSearched;
  const leadRecipe = showLeadSpread ? displayedRecipes[0] : null;
  const gridRecipes = showLeadSpread ? displayedRecipes.slice(1) : displayedRecipes;

  const switchView = (mode) => {
    if (mode === 'saved') {
      setSearchParams({ view: 'saved' });
    } else {
      setSearchParams({});
    }
  };

  const handleResetAll = () => {
    handleCategorySelect('All');
    handleSearchedMeal('');
    setSearchParams({});
  };

  const handleSurpriseMe = async () => {
    if (findingRandom) return;
    setFindingRandom(true);
    const meal = await fetchRandomRecipe();
    setFindingRandom(false);
    if (meal?.idMeal) {
      navigate(`/recipes/${encodeURIComponent(meal.idMeal)}`);
    }
  };

  const contextLabel = (() => {
    if (viewMode === 'saved') return 'Saved in your cookbook';
    if (selectedArea !== 'All') return `${selectedArea} cuisine`;
    if (selectedCategory !== 'All') return `in ${selectedCategory}`;
    return 'from the live index';
  })();

  return (
    <div className="min-h-screen bg-[var(--bg)] paper-grain text-[var(--ink)]">
      {/* Cookbook Index Header & Live Filters */}
      <section className="pt-12 md:pt-16 pb-10 border-b border-[var(--border)]">
        <div className="ed-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
                {viewMode === 'saved' ? 'Personal Collection' : 'Whiskit! Recipe Index'}
              </p>
              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.03] text-[clamp(2.4rem,4.8vw,4.1rem)]">
                {viewMode === 'saved'
                  ? 'Your bookmarked recipes.'
                  : 'Browse the living cookbook.'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSurpriseMe}
                disabled={findingRandom}
                className="btn-secondary !min-h-[44px] !px-4 !text-[0.875rem] disabled:opacity-60"
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
                <span>{findingRandom ? 'Picking…' : 'Surprise Me'}</span>
              </button>

              {/* View Switcher (All / Saved) */}
              <div
                className="inline-flex items-center p-1 rounded-[3px] bg-[var(--surface)] border border-[var(--border)]"
                role="tablist"
                aria-label="Recipe view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'all'}
                  onClick={() => switchView('all')}
                  className={`px-4 py-2 rounded-[2px] text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-[var(--ink)] text-[#faf8f3]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  All Recipes
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'saved'}
                  onClick={() => switchView('saved')}
                  className={`px-4 py-2 rounded-[2px] text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                    viewMode === 'saved'
                      ? 'bg-[var(--ink)] text-[#faf8f3]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  Saved ({favorites.length})
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'all' && <SearchFilter />}

          <p className="text-[0.875rem] text-[var(--ink-muted)] tabular-nums">
            Showing {displayedRecipes.length}{' '}
            {displayedRecipes.length === 1 ? 'recipe' : 'recipes'} {contextLabel}
          </p>
        </div>
      </section>

      {/* Editorial Content Spread */}
      <section className="py-14 md:py-20">
        <div className="ed-container space-y-16">
          {viewMode === 'all' && (isPending || isLoading) ? (
            <Loader label="Turning pages…" />
          ) : viewMode === 'all' && error ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.9rem] font-medium">
                Unable to load recipes
              </h2>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{error}</p>
              <button type="button" onClick={fetchRecipes} className="btn-primary">
                Try Again
              </button>
            </div>
          ) : displayedRecipes.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.9rem] font-medium">
                {viewMode === 'saved' ? 'No saved recipes yet' : 'No matching recipes'}
              </h2>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                {viewMode === 'saved'
                  ? 'Tap the bookmark icon on any recipe to keep it inside your personal Whiskit! collection.'
                  : 'Try another dish name, switch categories, or choose a different regional cuisine.'}
              </p>
              <button
                type="button"
                onClick={viewMode === 'saved' ? () => switchView('all') : handleResetAll}
                className="btn-secondary"
              >
                {viewMode === 'saved' ? 'Browse All Recipes' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <>
              {/* Lead Asymmetric Magazine Spread (avoids uniform repetitive cards) */}
              {leadRecipe && (
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[var(--border-strong)]">
                  <figure className="lg:col-span-7 space-y-2.5">
                    <NavLink
                      to={`/recipes/${encodeURIComponent(leadRecipe.idMeal)}`}
                      className="block group overflow-hidden rounded-[3px] aspect-[16/10] bg-[var(--surface)]"
                    >
                      <img
                        src={leadRecipe.strMealThumb}
                        alt={leadRecipe.strMeal}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    </NavLink>
                    <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
                      Featured Spread — {leadRecipe.strMeal}
                    </figcaption>
                  </figure>

                  <div className="lg:col-span-5 space-y-5">
                    <p className="text-[0.875rem] font-medium text-[var(--accent)]">
                      <span>Featured Entry</span>
                      {(leadRecipe.strArea || leadRecipe.strCategory) && (
                        <>
                          <span className="mx-2 text-[var(--border-strong)]" aria-hidden="true">·</span>
                          <span className="text-[var(--ink-muted)]">
                            {[leadRecipe.strArea, leadRecipe.strCategory].filter(Boolean).join(' · ')}
                          </span>
                        </>
                      )}
                    </p>
                    <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.06] text-[clamp(2rem,3.6vw,3.1rem)]">
                      {leadRecipe.strMeal}
                    </h2>
                    {leadRecipe.strInstructions && (
                      <p className="text-[1.02rem] leading-[1.7] text-[var(--ink-secondary)] line-clamp-3 max-w-[44ch]">
                        {leadRecipe.strInstructions}
                      </p>
                    )}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <NavLink
                        to={`/recipes/${encodeURIComponent(leadRecipe.idMeal)}`}
                        className="btn-primary"
                      >
                        <span>Open Recipe Spread</span>
                        <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(leadRecipe)}
                        aria-pressed={isFavorite(leadRecipe.idMeal)}
                        className={`inline-flex items-center gap-2 min-h-[46px] px-4 rounded-[3px] border text-[0.875rem] font-semibold transition-colors cursor-pointer ${
                          isFavorite(leadRecipe.idMeal)
                            ? 'bg-[var(--accent)] border-[var(--accent)] text-[#faf8f3]'
                            : 'border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isFavorite(leadRecipe.idMeal) ? 'fill-current' : ''}`}
                        />
                        <span>{isFavorite(leadRecipe.idMeal) ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Asymmetric Rhythm Recipe Gallery */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-12">
                {gridRecipes.map((currRecipe, idx) => (
                  <MealCard
                    key={currRecipe.idMeal}
                    recipe={currRecipe}
                    index={leadRecipe ? idx + 1 : idx}
                  />
                ))}
              </ul>
            </>
          )}

          {/* Recently Opened Cookbook Pages */}
          {recent.length > 0 && (
            <div className="pt-12 border-t border-[var(--border)] space-y-6">
              <div className="flex items-center gap-2.5 text-[var(--ink-secondary)]">
                <History className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display italic text-[1.25rem] font-medium text-[var(--ink)]">
                  Recently opened pages
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
                {recent.map((item) => (
                  <NavLink
                    key={item.idMeal}
                    to={`/recipes/${encodeURIComponent(item.idMeal)}`}
                    className="group space-y-2"
                  >
                    <div className="overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--surface)]">
                      <img
                        src={item.strMealThumb}
                        alt={item.strMeal}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                      />
                    </div>
                    <p className="text-[0.875rem] font-medium leading-snug text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                      {item.strMeal}
                    </p>
                  </NavLink>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
});

export default Recipes;