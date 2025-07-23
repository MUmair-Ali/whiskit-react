import { NavLink } from 'react-router-dom'
import './styles/MealCard.css'
import { memo } from 'react'

const MealCard = memo(({recipe}) => {

    return (
        <div className="glow-wrapper" key={recipe.idMeal}>
            <div className="glow-card">
                <div className="glow-image">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                </div>
                <div className="glow-content">
                <h3>{recipe.strMeal}</h3>
                <div className='tags'>{recipe.strTags === null ? (
                        <span className="tag none">none</span>
                    ) : (
                        recipe.strTags.split(',').map((tag, index) => (
                        <span key={index} className={`tag tag-${index % 5}`}>{tag.trim()}</span>
                        ))
                    )}
                </div>
                <p><strong>Origin: </strong> {recipe.strArea}</p>
                <p><strong>Category: </strong> {recipe.strCategory}</p>

                 <div className="button-container">
                        <NavLink to={`/recipes/${recipe.strMeal}`}>
                            <button className='recipe-details-button'>
                               <span>View Recipe</span>
                                  <svg xmlns="http://www.w3.org/2000/svg" 
                                  viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                                  strokeWidth="2" 
                                  strokeLinecap="round" strokeLinejoin="round"
                                  width={24} height={20}
                                  >
                                    <path d="M5 12h14"></path>
                                    <path d="M12 5l7 7-7 7"></path>
                                  </svg>
                            </button>
                        </NavLink>
                    </div>

                </div>
            </div>
        </div>
    )

})

export default MealCard