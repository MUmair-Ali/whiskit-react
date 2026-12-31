import { memo, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import Loader from '../components/UI/Loader';
import MealCard from '../components/UI/MealCard';
import SearchFilter from '../components/UI/SearchFilter';
import { RecipeContext } from '../services/RecipeContext';

const Recipes = memo(() => {
  const [searchParams, setSearchParams] = useSearchParams();
  const viewMode = searchParams.get('view') === 'saved' ? 'saved' : 'all';

  const {
    state,
    isPending,
    filteredRecipes,
    handleSearchedMeal,
    handleCategorySelect,
    fetchRecipes,
  } = useContext(RecipeContext);
  const { isLoading, error, hasSearched, selectedCategory, favorites } = state;

  const displayedRecipes = viewMode === 'saved' ? favorites : filteredRecipes;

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

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Header & Controls */}
      <section className="pt-14 md:pt-20 pb-10 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="ed-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
                {viewMode === 'saved' ? 'Personal Collection' : 'Recipe Index'}
              </p>
              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[clamp(2.4rem,4.8vw,4.1rem)]">
                {viewMode === 'saved'
                  ? 'Your saved recipes.'
                  : 'Discover something worth cooking.'}
              </h1>
            </div>

            <div className="flex items-center gap-5">
              {/* Functional View Switcher (All / Saved) */}
              <div
                className="inline-flex items-center p-1 rounded-full bg-[var(--surface)] border border-[var(--border)]"
                role="tablist"
                aria-label="Recipe view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'all'}
                  onClick={() => switchView('all')}
                  className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-[var(--ink)] text-white'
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
                  className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                    viewMode === 'saved'
                      ? 'bg-[var(--ink)] text-white'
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
            {displayedRecipes.length === 1 ? 'recipe' : 'recipes'}
            {viewMode === 'all' && selectedCategory !== 'All'
              ? ` in ${selectedCategory}`
              : ''}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 md:py-20">
        <div className="ed-container">
          {viewMode === 'all' && (isPending || isLoading) ? (
            <Loader />
          ) : viewMode === 'all' && error ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.85rem] font-medium">
                Unable to load recipes
              </h2>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={fetchRecipes}
                className="btn-primary"
              >
                Try Again
              </button>
            </div>
          ) : displayedRecipes.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.85rem] font-medium">
                {viewMode === 'saved' ? 'No saved recipes yet' : 'No recipes found'}
              </h2>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                {viewMode === 'saved'
                  ? 'Bookmark any recipe card or detail page to keep it inside your personal collection.'
                  : hasSearched
                  ? 'Try a different keyword or clear the active category filter.'
                  : 'No dishes match this category right now.'}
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
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
              {displayedRecipes.map((currRecipe) => (
                <MealCard key={currRecipe.idMeal} recipe={currRecipe} />
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
});

export default Recipes;