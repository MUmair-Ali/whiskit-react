import { memo, useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiArrowRight, FiBookmark } from 'react-icons/fi';
import { RecipeContext } from '../../services/RecipeContext';

const MealCard = memo(({ recipe }) => {
  const [imgError, setImgError] = useState(false);
  const { isFavorite, toggleFavorite } = useContext(RecipeContext);
  const saved = isFavorite(recipe.idMeal);

  const tags = recipe.strTags
    ? recipe.strTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe);
  };

  return (
    <li className="group flex flex-col border-b border-[var(--border)] pb-6">
      <div className="relative">
        <NavLink
          to={`/recipes/${encodeURIComponent(recipe.strMeal)}`}
          className="block overflow-hidden rounded-[4px] aspect-[4/3] bg-[var(--surface)]"
        >
          {!imgError && recipe.strMealThumb ? (
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[var(--surface)]">
              <span className="font-display text-[1.2rem] text-[var(--ink-secondary)]">
                {recipe.strMeal}
              </span>
            </div>
          )}
        </NavLink>

        <button
          type="button"
          onClick={handleToggle}
          aria-label={saved ? `Remove ${recipe.strMeal} from saved` : `Save ${recipe.strMeal}`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            saved
              ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
              : 'bg-[var(--surface-pure)]/92 border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
          }`}
        >
          <FiBookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <NavLink
        to={`/recipes/${encodeURIComponent(recipe.strMeal)}`}
        className="flex flex-col flex-1 gap-2 pt-4"
      >
        <p className="text-[0.8125rem] text-[var(--ink-muted)] truncate">
          <span>{recipe.strArea || 'Global'}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{recipe.strCategory || 'Dish'}</span>
        </p>

        <h3 className="font-display text-[1.35rem] font-medium tracking-[-0.015em] leading-[1.22] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
          {recipe.strMeal}
        </h3>

        {tags.length > 0 && (
          <p className="text-[0.8125rem] text-[var(--ink-muted)] truncate">
            {tags.join(' · ')}
          </p>
        )}

        <div className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
          <span>View Recipe</span>
          <FiArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </NavLink>
    </li>
  );
});

export default MealCard;