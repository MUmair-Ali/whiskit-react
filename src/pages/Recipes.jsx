import { memo, useContext } from 'react';
import Loader from '../components/UI/Loader';
import MealCard from '../components/UI/MealCard';
import SearchFilter from '../components/UI/SearchFilter';
import { RecipeContext } from '../services/RecipeContext';

const Recipes = memo(() => {
  const {
    state,
    isPending,
    filteredRecipes,
    handleSearchedMeal,
    handleCategorySelect,
    fetchRecipes,
  } = useContext(RecipeContext);
  const { isLoading, error, hasSearched, selectedCategory } = state;

  const handleResetAll = () => {
    handleCategorySelect('All');
    handleSearchedMeal('');
  };

  return (
    <div className="pt-[72px] min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      {/* Editorial Header */}
      <section className="pt-16 pb-10 border-b border-[var(--hairline)]">
        <div className="editorial-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)]">
                Recipe Collection
              </p>
              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(2.4rem,4.8vw,4rem)]">
                Find your next favorite dish.
              </h1>
            </div>
            {!isLoading && !error && (
              <p className="text-[0.9375rem] text-[var(--ink-muted)] tabular-nums shrink-0">
                {filteredRecipes.length}{' '}
                {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
                {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              </p>
            )}
          </div>

          <SearchFilter />
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-14 md:py-20">
        <div className="editorial-container">
          {isPending || isLoading ? (
            <Loader />
          ) : error ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.75rem] font-medium">
                Unable to load recipes
              </h2>
              <p className="text-[var(--ink-muted)] leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={fetchRecipes}
                className="editorial-btn-primary"
              >
                Try Again
              </button>
            </div>
          ) : filteredRecipes.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto space-y-5">
              <h2 className="font-display text-[1.85rem] font-medium">
                No recipes found
              </h2>
              <p className="text-[var(--ink-muted)] leading-relaxed">
                {hasSearched
                  ? 'Try a different keyword or clear the active category filter.'
                  : 'No dishes match this category right now.'}
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="editorial-btn-secondary"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
              {filteredRecipes.map((currRecipe) => (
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