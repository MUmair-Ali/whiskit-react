import axios from "axios";

const api = axios.create({
    baseURL: 'https://www.themealdb.com/api/json/v1/1/'
})

export const getMealsRecipes = () => {
    return api.get('search.php?s=A')
}

export const getMealRecipe = (name) => {
    return api.get(`search.php?s=${name}`)
}

export const getMealCategories = () => {
    return api.get('categories.php')
}
