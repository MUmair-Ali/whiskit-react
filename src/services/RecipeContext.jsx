/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useReducer, useTransition } from 'react';
import {
  getMealAreas,
  getMealById,
  getMealCategories,
  getMealRecipe,
  getMealsByArea,
  getMealsByCategory,
  getMealsRecipes,
  getRandomMeal,
} from './ApiData';

const FAVORITES_KEY = 'whiskit_saved_recipes_v1';
const RECENT_KEY = 'whiskit_recent_recipes_v1';

function loadStorageList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStorageList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

const initialState = {
  recipes: [],
  recipe: null,
  search: '',
  hasSearched: false,
  categories: [],
  areas: [],
  selectedCategory: 'All',
  selectedArea: 'All',
  order: '',
  show: false,
  isLoading: true,
  isDetailLoading: false,
  initialLoaded: false,
  error: null,
  favorites: loadStorageList(FAVORITES_KEY),
  recent: loadStorageList(RECENT_KEY),
};

const recipeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_RECIPES':
      return {
        ...state,
        recipes: Array.isArray(action.payload) ? action.payload : [],
        isLoading: false,
        initialLoaded: true,
        error: null,
      };
    case 'SET_RECIPE':
      return {
        ...state,
        recipe: action.payload || null,
        isDetailLoading: false,
        error: null,
      };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_HAS_SEARCHED':
      return { ...state, hasSearched: action.payload };
    case 'SET_CATEGORIES':
      return {
        ...state,
        categories: Array.isArray(action.payload) ? action.payload : [],
      };
    case 'SET_AREAS':
      return {
        ...state,
        areas: Array.isArray(action.payload) ? action.payload : [],
      };
    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'SET_SELECTED_AREA':
      return { ...state, selectedArea: action.payload };
    case 'SET_ORDER':
      return { ...state, order: action.payload };
    case 'SET_SHOW':
      return { ...state, show: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: true, error: null };
    case 'SET_DETAIL_LOADING':
      return { ...state, isDetailLoading: true, recipe: null, error: null };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
        isDetailLoading: false,
        initialLoaded: true,
      };
    case 'SET_FAVORITES':
      return { ...state, favorites: action.payload };
    case 'SET_RECENT':
      return { ...state, recent: action.payload };
    default:
      return state;
  }
};

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(recipeReducer, initialState);
  const [isPending, startTransition] = useTransition();

  const recordRecent = useCallback((meal) => {
    if (!meal || !meal.idMeal || !meal.strMeal) return;
    const summary = {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      strCategory: meal.strCategory || '',
      strArea: meal.strArea || '',
    };
    const current = loadStorageList(RECENT_KEY);
    const next = [summary, ...current.filter((item) => item.idMeal !== meal.idMeal)].slice(0, 6);
    saveStorageList(RECENT_KEY, next);
    dispatch({ type: 'SET_RECENT', payload: next });
  }, []);

  const fetchRecipes = useCallback(async () => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const res = await getMealsRecipes();
      const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
      startTransition(() => {
        dispatch({ type: 'SET_RECIPES', payload: meals });
      });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Unable to load recipes.' });
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const fetchCategoriesAndAreas = useCallback(async () => {
    try {
      const [catRes, areaRes] = await Promise.all([getMealCategories(), getMealAreas()]);
      const categories = Array.isArray(catRes?.data?.categories) ? catRes.data.categories : [];
      const areas = Array.isArray(areaRes?.data?.meals)
        ? areaRes.data.meals.map((a) => a.strArea).filter((a) => a && a !== 'Unknown')
        : [];
      startTransition(() => {
        dispatch({ type: 'SET_CATEGORIES', payload: categories });
        dispatch({ type: 'SET_AREAS', payload: areas });
      });
    } catch {
      // Categories and areas degrade gracefully without blocking recipes
    }
  }, []);

  useEffect(() => {
    fetchCategoriesAndAreas();
  }, [fetchCategoriesAndAreas]);

  const fetchRecipeByName = useCallback(
    async (name) => {
      dispatch({ type: 'SET_DETAIL_LOADING' });
      try {
        const cleaned = (name || '').trim();
        let meals = [];

        if (/^\d{4,7}$/.test(cleaned)) {
          const byId = await getMealById(cleaned);
          meals = Array.isArray(byId?.data?.meals) ? byId.data.meals : [];
        } else {
          const res = await getMealRecipe(encodeURIComponent(cleaned));
          meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];

          if (meals.length === 0 && cleaned.includes(' ')) {
            const parts = cleaned.split(/\s+/).filter(Boolean);
            const fallbackTerm = parts[parts.length - 1];
            if (fallbackTerm && fallbackTerm.length >= 3) {
              const fallbackRes = await getMealRecipe(encodeURIComponent(fallbackTerm));
              meals = Array.isArray(fallbackRes?.data?.meals) ? fallbackRes.data.meals : [];
            }
          }
        }

        const picked = meals[0] || null;
        if (picked) {
          recordRecent(picked);
        }
        startTransition(() => {
          dispatch({ type: 'SET_RECIPE', payload: picked });
        });
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: error.message || 'Unable to load recipe details.',
        });
      }
    },
    [recordRecent]
  );

  const fetchRandomRecipe = useCallback(async () => {
    try {
      const res = await getRandomMeal();
      const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
      return meals[0] || null;
    } catch {
      return null;
    }
  }, []);

  const setSearchTerm = useCallback((term) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  }, []);

  const handleSearchedMeal = useCallback(
    (searchTerm) => {
      const trimmed = (searchTerm || '').trim();
      dispatch({ type: 'SET_SEARCH', payload: searchTerm });
      if (trimmed !== '') {
        dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
        dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
        dispatch({ type: 'SET_LOADING' });
        getMealRecipe(encodeURIComponent(trimmed))
          .then((res) => {
            const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
            startTransition(() => {
              dispatch({ type: 'SET_RECIPES', payload: meals });
              dispatch({ type: 'SET_HAS_SEARCHED', payload: true });
            });
          })
          .catch((error) => {
            dispatch({ type: 'SET_ERROR', payload: error.message || 'Search failed.' });
          });
      } else {
        dispatch({ type: 'SET_HAS_SEARCHED', payload: false });
        dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
        dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
        fetchRecipes();
      }
    },
    [fetchRecipes]
  );

  const handleCategorySelect = useCallback(
    async (category) => {
      dispatch({ type: 'SET_SELECTED_CATEGORY', payload: category });
      dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
      dispatch({ type: 'SET_SEARCH', payload: '' });
      dispatch({ type: 'SET_HAS_SEARCHED', payload: false });

      if (category === 'All') {
        await fetchRecipes();
        return;
      }

      dispatch({ type: 'SET_LOADING' });
      try {
        const res = await getMealsByCategory(category);
        const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
        const annotated = meals.map((m) => ({
          ...m,
          strCategory: m.strCategory || category,
        }));
        startTransition(() => {
          dispatch({ type: 'SET_RECIPES', payload: annotated });
        });
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: error.message || `Unable to load ${category} recipes.`,
        });
      }
    },
    [fetchRecipes]
  );

  const handleAreaSelect = useCallback(
    async (area) => {
      dispatch({ type: 'SET_SELECTED_AREA', payload: area });
      dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
      dispatch({ type: 'SET_SEARCH', payload: '' });
      dispatch({ type: 'SET_HAS_SEARCHED', payload: false });

      if (area === 'All') {
        await fetchRecipes();
        return;
      }

      dispatch({ type: 'SET_LOADING' });
      try {
        const res = await getMealsByArea(area);
        const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
        const annotated = meals.map((m) => ({
          ...m,
          strArea: m.strArea || area,
        }));
        startTransition(() => {
          dispatch({ type: 'SET_RECIPES', payload: annotated });
        });
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: error.message || `Unable to load ${area} cuisine.`,
        });
      }
    },
    [fetchRecipes]
  );

  const filteredRecipes = useMemo(() => {
    const safeRecipes = Array.isArray(state.recipes) ? state.recipes : [];
    if (!state.order) return safeRecipes;
    return [...safeRecipes].sort((a, b) =>
      state.order === 'ASC'
        ? a.strMeal.localeCompare(b.strMeal)
        : b.strMeal.localeCompare(a.strMeal)
    );
  }, [state.recipes, state.order]);

  const toggleFavorite = useCallback(
    (meal) => {
      if (!meal || !meal.idMeal) return;
      const exists = state.favorites.some((item) => item.idMeal === meal.idMeal);
      const next = exists
        ? state.favorites.filter((item) => item.idMeal !== meal.idMeal)
        : [
            {
              idMeal: meal.idMeal,
              strMeal: meal.strMeal,
              strMealThumb: meal.strMealThumb,
              strCategory: meal.strCategory || '',
              strArea: meal.strArea || '',
              strTags: meal.strTags || null,
            },
            ...state.favorites,
          ];
      dispatch({ type: 'SET_FAVORITES', payload: next });
      saveStorageList(FAVORITES_KEY, next);
    },
    [state.favorites]
  );

  const isFavorite = useCallback(
    (idMeal) => state.favorites.some((item) => item.idMeal === idMeal),
    [state.favorites]
  );

  const handleOrderChange = useCallback((order) => {
    dispatch({ type: 'SET_ORDER', payload: order });
  }, []);

  const handleButtonToggle = useCallback(() => {
    dispatch({ type: 'SET_SHOW', payload: !state.show });
  }, [state.show]);

  const setMenuOpen = useCallback((open) => {
    dispatch({ type: 'SET_SHOW', payload: open });
  }, []);

  const contextValues = useMemo(
    () => ({
      state,
      isPending,
      filteredRecipes,
      fetchRecipes,
      fetchRecipeByName,
      fetchRandomRecipe,
      fetchCategoriesAndAreas,
      handleCategorySelect,
      handleAreaSelect,
      handleOrderChange,
      handleSearchedMeal,
      setSearchTerm,
      handleButtonToggle,
      setMenuOpen,
      toggleFavorite,
      isFavorite,
    }),
    [
      state,
      isPending,
      filteredRecipes,
      fetchRecipes,
      fetchRecipeByName,
      fetchRandomRecipe,
      fetchCategoriesAndAreas,
      handleCategorySelect,
      handleAreaSelect,
      handleOrderChange,
      handleSearchedMeal,
      setSearchTerm,
      handleButtonToggle,
      setMenuOpen,
      toggleFavorite,
      isFavorite,
    ]
  );

  return <RecipeContext.Provider value={contextValues}>{children}</RecipeContext.Provider>;
};