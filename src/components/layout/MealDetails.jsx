/* eslint-disable react-hooks/exhaustive-deps */
import { NavLink, useParams } from 'react-router-dom'
import './styles/MealDetails.css'
import { memo, useContext, useEffect} from 'react'
import Loader from '../UI/Loader'
import { TbBowlSpoonFilled } from "react-icons/tb";
import { RecipeContext } from '../../services/RecipeContext'
import { RiArrowGoBackLine } from "react-icons/ri";

const MealDetails = memo(() => {

    const {id} = useParams()
    const {state, isPending, fetchRecipeByName} = useContext(RecipeContext)
    const {recipe} = state

    useEffect(() => {
        if(id) {
            fetchRecipeByName(id)
        }
    }, [id])

    if(isPending || !recipe) return <Loader />

    const {
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
    strTags,
    strInstructions,
    strYoutube,
    strSource,
  } = recipe;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

    return (
         <section className="meal-details-section">
      <div className="container grid grid-two-cols meal-details-wrapper">
        <div className="meal-image-section">
          <div className="meal-image">
              {strSource ? (
                <NavLink to={strSource}>
                   <img src={strMealThumb} alt={strMeal} />
                </NavLink>
              ) : (
                <img src={strMealThumb} alt={strMeal} />
              )}
          </div>
          
          {/* Recipe summary card */}
          <div className="recipe-summary">
            <h4>Quick Info</h4>
            <div className="summary-stats">
              <div className="stat-item">
                <span className="stat-number">{ingredients.length}</span>
                <span className="stat-label">Ingredients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{strCategory}</span>
                <span className="stat-label">Category</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{strArea}</span>
                <span className="stat-label">Cuisine</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{strYoutube ? '✓' : '✗'}</span>
                <span className="stat-label">Video</span>
              </div>
            </div>
          </div>

          {/* Cooking Tips Card */}
          <div className="cooking-tips">
            <h4>💡 Cooking Tips</h4>
            <div className="tips-list">
              <div className="tip-item">
                <span className="tip-icon">🔥</span>
                <span className="tip-text">Prep all ingredients before cooking</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon">⏰</span>
                <span className="tip-text">Read instructions completely first</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon">🧂</span>
                <span className="tip-text">Taste and adjust seasoning</span>
              </div>
            </div>
          </div>

          {/* Share Recipe Card */}
          <div className="share-recipe">
            <h4>📤 Share Recipe</h4>
            <div className="share-buttons">
              <button className="share-btn" onClick={() => navigator.share({title: strMeal, url: window.location.href})}>
                <span>📱</span>
                Share
              </button>
              <button className="share-btn" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                <span>📋</span>
                Copy Link
              </button>
              <button className="share-btn" onClick={() => window.print()}>
                <span>🖨️</span>
                Print
              </button>
            </div>
          </div>

          {/* Quick Notes Card */}
          <div className="quick-notes">
            <h4>📝 Quick Notes</h4>
            <textarea 
              placeholder="Add your cooking notes..."
              className="notes-textarea"
              rows={4}
            />
          </div>
        </div>
        
        <div className="meal-content">
          <h1 className="meal-title">{strMeal}</h1>
          <div className='tags'>
            {strTags ? (
              strTags.split(',').map((tag, index) => (
                <span key={index} className={`tag tag-${index % 5}`}>{tag.trim()}</span>
              ))
            ) : (
              <span className="tag none">none</span>
            )}
          </div>

          <p className="meal-meta">
            <strong>Category:</strong> {strCategory} | <strong>Origin:</strong> {strArea}
          </p>

          <h3>Ingredients</h3>
          <ul className="ingredient-list">
            {ingredients.map((item, index) => (
              <li key={index}><strong><TbBowlSpoonFilled /></strong> {item}</li>
            ))}
          </ul>

          <h3>Instructions</h3>
          <p className="meal-instructions">{strInstructions}</p>

          <div className="meal-links">
            {strYoutube && (
              <NavLink to={strYoutube}>
                <button className='button-with-icon'>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    id="Play"
                    className="icon"
                  >
                    <path
                      d="M12 39c-.549 0-1.095-.15-1.578-.447A3.008 3.008 0 0 1 9 36V12c0-1.041.54-2.007 1.422-2.553a3.014 3.014 0 0 1 2.919-.132l24 12a3.003 3.003 0 0 1 0 5.37l-24 12c-.42.21-.885.315-1.341.315z"
                      fill="#ffffff"
                      className="color000000 svgShape"
                    ></path>
                  </svg>
                <span className='text'>Watch Tutorial</span>
                </button>
              </NavLink>
               
            )}

            <NavLink to='/recipes'>
              <button><RiArrowGoBackLine /> Go Back</button>
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  )
})

export default MealDetails