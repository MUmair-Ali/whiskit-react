import { memo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const MealCard = memo(({ recipe }) => {
  const [imgError, setImgError] = useState(false);

  const tags = recipe.strTags
    ? recipe.strTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  return (
    <li className="group flex flex-col border-b border-[var(--hairline)] pb-6">
      <NavLink
        to={`/recipes/${encodeURIComponent(recipe.strMeal)}`}
        className="flex flex-col flex-1 gap-4 focus-visible:outline-offset-4"
      >
        <div className="relative overflow-hidden rounded-[6px] aspect-[4/3] bg-[var(--surface)]">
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
            <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#f2ece1] to-[#e7dfd1]">
              <span className="font-display text-[1.25rem] text-[var(--ink-muted)]">
                {recipe.strMeal}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col flex-1 gap-2">
          {/* Unboxed clean metadata with typographic separator */}
          <p className="text-[0.8125rem] text-[var(--ink-muted)] truncate">
            <span>{recipe.strArea || 'Global'}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{recipe.strCategory || 'Dish'}</span>
          </p>

          <h3 className="font-display text-[1.35rem] font-medium tracking-[-0.015em] leading-[1.22] text-[var(--ink)] group-hover:text-[var(--saffron-deep)] transition-colors">
            {recipe.strMeal}
          </h3>

          {tags.length > 0 && (
            <p className="text-[0.8125rem] text-[var(--ink-subtle)] truncate">
              {tags.join(' · ')}
            </p>
          )}

          <div className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--ink)] group-hover:text-[var(--saffron-deep)] transition-colors">
            <span>View Recipe</span>
            <FiArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </NavLink>
    </li>
  );
});

export default MealCard;