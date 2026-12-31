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
        <form onSubmit={handleSubmit} className="relative flex-1 max-w-xl flex items-center gap-2.5">
          <div className="relative flex-1">
            <FiSearch
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search recipes by dish or keyword…"
              aria-label="Search recipes"
              className="w-full h-12 pl-11 pr-10 rounded-full bg-[var(--surface-pure)] border border-[var(--border-strong)] text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search text"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-black/5 transition-colors cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="btn-primary !min-h-[48px] !px-6"
          >
            {hasSearched && search.trim() === '' ? 'Reset' : 'Search'}
          </button>
        </form>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface)] border border-[var(--border)] self-start md:self-auto"
          role="group"
          aria-label="Sort recipes"
        >
          <button
            type="button"
            onClick={() => handleOrderChange('ASC')}
            aria-pressed={order === 'ASC'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.875rem] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              order === 'ASC'
                ? 'bg-[var(--ink)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>A–Z</span>
          </button>
          <button
            type="button"
            onClick={() => handleOrderChange('DESC')}
            aria-pressed={order === 'DESC'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.875rem] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              order === 'DESC'
                ? 'bg-[var(--ink)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            <FiArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Z–A</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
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
          className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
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
              className={`px-4 py-2 rounded-full text-[0.875rem] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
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