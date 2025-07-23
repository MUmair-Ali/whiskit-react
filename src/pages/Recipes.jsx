import './styles/Recipes.css'
import Loader from '../components/UI/Loader'
import MealCard from '../components/UI/MealCard'
import SearchFilter from '../components/UI/SearchFilter'
import { RecipeContext } from '../services/RecipeContext'
import { memo, useContext } from 'react'


const Recipes = memo(() => {

    const {state, isPending, filteredRecipes} = useContext(RecipeContext)
    const {isLoading} = state

    if(isPending || isLoading) return <Loader />
    return(
       <>
        <div className='search-filter-section'>
            <SearchFilter />
        </div>
        <section className='recipes-section'>
                <ul className='grid grid-four-cols'>
                    { filteredRecipes.length === 0 && (
                        <div className='no-recipes'>
                            <h2 className='banner-heading'>No Recipes Found</h2>
                            <p className='banner-text'>Try searching for a different recipe or category.</p>
                        </div>
                    )}
                    {filteredRecipes.length > 0 && (
                        filteredRecipes.map(currRecipe => <MealCard key={currRecipe.idMeal} recipe={currRecipe} />)
                    )}
                </ul>
        </section>
       </>
    )
})

export default Recipes