import { memo, useContext } from "react";
import "./styles/SearchFilter.css";
import { RecipeContext } from "../../services/RecipeContext";
import { CiSearch } from "react-icons/ci";
import { MdClear } from "react-icons/md";

const SearchFilter = memo(() => {

  const {state, handleCategorySelect, handleOrderChange, handleSearchedMeal, setSearchTerm} = useContext(RecipeContext);
  const {categories, selectedCategory, search, hasSearched} = state;

  return (
    <section className='search-filter section'>
      <div className="container">
        <div className="search-controls">
          {/* Sort Buttons */}
          <div className="sort-buttons">
            <button 
            className="sort-btn asc-btn" 
            title="Sort Ascending"
            onClick={() => handleOrderChange('ASC')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 14L12 9L17 14H7Z" fill="currentColor"/>
              </svg>
              ASC
            </button>

            <button 
            className="sort-btn desc-btn" 
            title="Sort Descending"
            onClick={() => handleOrderChange('DESC')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 10L12 15L17 10H7Z" fill="currentColor"/>
              </svg>
              DESC
            </button>
          </div>

          {/* Search Input */}
          <div className="search-input-wrapper">
            <input 
              className="search-input" 
              type='text' 
              placeholder='Search recipes...'
              onChange={(e) => setSearchTerm(e.target.value)}
              value={search}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearchedMeal(search);
                }
              }}
            />
            <button 
            className="search-button"
            onClick={() => {
              if (hasSearched && search.trim() !== "") {
                setSearchTerm('');
                handleSearchedMeal('');
              } else {
                handleSearchedMeal(search);
              }
            }}
            >
              {hasSearched ? <MdClear className="icon" /> : <CiSearch className="icon" />}
              {hasSearched ? "Clear Search" : "Search"}
            </button>
          </div>
      </div>
                <div className="category-filter-bar">
          <div className="categories-container">
            <button 
              className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('All')}
            >
              <div className="category-btn-content">
                <span className="category-name">All Categories</span>
              </div>
            </button>
            {categories.map((category, index) => (
              <button 
                key={index}
                className={`category-btn ${selectedCategory === category.strCategory ? 'active' : ''}`}
                onClick={() => handleCategorySelect(category.strCategory)}
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${category.strCategoryThumb})`
                }}
              >
                <div className="category-btn-content">
                  <span className="category-name">{category.strCategory}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})

export default SearchFilter