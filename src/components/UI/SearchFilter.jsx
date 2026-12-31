import { memo, useContext } from 'react';
import { ArrowDown, ArrowUp, Globe, Search, X } from 'lucide-react';
import { RecipeContext } from '../../services/RecipeContext';

const SearchFilter = memo(() => {
  const {
    state,
    handleCategorySelect,
    handleAreaSelect,
    handleOrderChange,
    handleSearchedMeal,
    setSearchTerm,
  } = useContext(RecipeContext);
  const { categories, areas, selectedCategory, selectedArea, search, hasSearched, order } = state;

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearchedMeal(search);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    handleSearchedMeal('');
  };

  const hasActiveFilter =
    selectedCategory !== 'All' || selectedArea !== 'All' || hasSearched || order !== '';

  const handleResetAll = () => {
    handleOrderChange('');
    handleSearchedMeal('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <form onSubmit={handleSubmit} className="relative flex-1 max-w-xl flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search recipes by dish or keyword…"
              aria-label="Search recipes"
              className="w-full h-12 pl-11 pr-10 rounded-[3px] bg-[var(--surface-pure)] border border-[var(--border-strong)] text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search text"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-[3px] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button type="submit" className="btn-primary !min-h-[48px] !px-6">
            <span>{hasSearched && search.trim() === '' ? 'Reset' : 'Search'}</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3">
          {/* Cuisine / Area Selector */}
          <div className="relative inline-flex items-center">
            <Globe
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <select
              aria-label="Filter by cuisine"
              value={selectedArea}
              onChange={(e) => handleAreaSelect(e.target.value)}
              className="h-12 pl-9 pr-8 rounded-[3px] bg-[var(--surface-pure)] border border-[var(--border-strong)] text-[0.9rem] font-medium text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
            >
              <option value="All">All Cuisines</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Segmented Control */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-[3px] bg-[var(--surface)] border border-[var(--border)]"
            role="group"
            aria-label="Sort recipes"
          >
            <button
              type="button"
              onClick={() => handleOrderChange(order === 'ASC' ? '' : 'ASC')}
              aria-pressed={order === 'ASC'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] text-[0.875rem] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                order === 'ASC'
                  ? 'bg-[var(--ink)] text-[#faf8f3]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>A–Z</span>
            </button>
            <button
              type="button"
              onClick={() => handleOrderChange(order === 'DESC' ? '' : 'DESC')}
              aria-pressed={order === 'DESC'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] text-[0.875rem] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                order === 'DESC'
                  ? 'bg-[var(--ink)] text-[#faf8f3]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Z–A</span>
            </button>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetAll}
              className="ed-link text-[0.875rem] font-semibold text-[var(--accent)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              Reset all
            </button>
          )}
        </div>
      </div>

      {/* Category Chapter Tabs (fetch full real category results from TheMealDB) */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar"
        role="tablist"
        aria-label="Filter by recipe category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All' && selectedArea === 'All'}
          onClick={() => handleCategorySelect('All')}
          className={`px-4 py-2 rounded-[3px] text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            selectedCategory === 'All' && selectedArea === 'All'
              ? 'bg-[var(--accent)] text-[#faf8f3] border-[var(--accent)]'
              : 'bg-[var(--surface-pure)] text-[var(--ink-secondary)] border-[var(--border)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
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
              className={`px-4 py-2 rounded-[3px] text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--accent)] text-[#faf8f3] border-[var(--accent)]'
                  : 'bg-[var(--surface-pure)] text-[var(--ink-secondary)] border-[var(--border)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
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