import { memo, useContext } from 'react';
import { FiSearch, FiX, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { RecipeContext } from '../../services/RecipeContext';

const SearchFilter = memo(() => {
  const {
    state,
    handleCategorySelect,
    handleOrderChange,
    handleSearchedMeal,
    setSearchTerm,
  } = useContext(RecipeContext);
  const { categories, selectedCategory, search, hasSearched, order } = state;

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearchedMeal(search);
  };

  const handleClear = () => {
    setSearchTerm('');
    handleSearchedMeal('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <form onSubmit={handleSubmit} className="relative flex-1 max-w-xl flex items-center gap-2">
          <div className="relative flex-1">
            <FiSearch
              className="w-4 h-4 text-[var(--ink-subtle)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search recipes by name…"
              aria-label="Search recipes"
              className="w-full h-12 pl-11 pr-10 rounded-full bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--saffron-deep)] focus:outline-none transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search text"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-black/5 transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="editorial-btn-primary !min-h-[48px] !px-6"
          >
            {hasSearched && search.trim() === '' ? 'Reset' : 'Search'}
          </button>
        </form>

        {/* Segmented Sort Control */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface)] border border-[var(--hairline)] self-start md:self-auto"
          role="group"
          aria-label="Sort recipes"
        >
          <button
            type="button"
            onClick={() => handleOrderChange('ASC')}
            aria-pressed={order === 'ASC'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.875rem] font-medium transition-colors whitespace-nowrap ${
              order === 'ASC'
                ? 'bg-[var(--ink)] text-[var(--canvas)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>A–Z</span>
          </button>
          <button
            type="button"
            onClick={() => handleOrderChange('DESC')}
            aria-pressed={order === 'DESC'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.875rem] font-medium transition-colors whitespace-nowrap ${
              order === 'DESC'
                ? 'bg-[var(--ink)] text-[var(--canvas)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <FiArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Z–A</span>
          </button>
        </div>
      </div>

      {/* Interactive Category Filter Bar */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1"
        role="tablist"
        aria-label="Filter by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All'}
          onClick={() => handleCategorySelect('All')}
          className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors ${
            selectedCategory === 'All'
              ? 'bg-[var(--ink)] text-[var(--canvas)] border-[var(--ink)]'
              : 'bg-transparent text-[var(--ink-muted)] border-[var(--hairline-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => {
          const active = selectedCategory === category.strCategory;
          return (
            <button
              key={category.idCategory || category.strCategory}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategorySelect(category.strCategory)}
              className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors ${
                active
                  ? 'bg-[var(--ink)] text-[var(--canvas)] border-[var(--ink)]'
                  : 'bg-transparent text-[var(--ink-muted)] border-[var(--hairline-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
              }`}
            >
              {category.strCategory}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default SearchFilter;