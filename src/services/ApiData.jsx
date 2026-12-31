import axios from 'axios';

const api = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1/',
  timeout: 12000,
});

export const getMealsRecipes = () => api.get('search.php?s=A');

export const getMealRecipe = (name) => api.get(`search.php?s=${name}`);

export const getMealById = (id) => api.get(`lookup.php?i=${id}`);

export const getRandomMeal = () => api.get('random.php');

export const getMealCategories = () => api.get('categories.php');

export const getMealAreas = () => api.get('list.php?a=list');

export const getMealsByCategory = (category) =>
  api.get(`filter.php?c=${encodeURIComponent(category)}`);

export const getMealsByArea = (area) =>
  api.get(`filter.php?a=${encodeURIComponent(area)}`);
