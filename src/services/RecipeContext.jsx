/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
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

// Generic words we avoid using as the sole fallback lookup term for multi-word titles
const GENERIC_DISH_WORDS = new Set([
  'chicken',
  'beef',
  'lamb',
  'pork',
  'fish',
  'pizza',
  'soup',
  'salad',
  'cake',
  'bread',
  'sauce',
  'rice',
  'with',
  'and',
  'the',
]);

const FEATURED_RECIPE_FALLBACK_IDS = {
  'pizza margherita': '53014',
  'chicken biryani': '52805',
  'butter chicken': '52795',
};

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
  detailError: null,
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
        detailError: null,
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
      return { ...state, isDetailLoading: true, recipe: null, detailError: null };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
        initialLoaded: true,
      };
    case 'SET_DETAIL_ERROR':
      return {
        ...state,
        detailError: action.payload,
        isDetailLoading: false,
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
  const listReqIdRef = useRef(0);
  const detailReqIdRef = useRef(0);
  const areaToCountryRef = useRef({});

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
    const reqId = ++listReqIdRef.current;
    dispatch({ type: 'SET_LOADING' });
    try {
      const meals = await getMealsRecipes();
      if (reqId !== listReqIdRef.current) return;
      dispatch({ type: 'SET_RECIPES', payload: meals });
    } catch (error) {
      if (reqId !== listReqIdRef.current) return;
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Unable to load recipes.' });
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const fetchCategoriesAndAreas = useCallback(async () => {
    try {
      const [categories, rawAreas] = await Promise.all([getMealCategories(), getMealAreas()]);

      const seen = new Set();
      const dedupedAreas = [];
      const areaMap = {};

      rawAreas.forEach((entry) => {
        const area = (entry?.strArea || '').trim();
        const country = (entry?.strCountry || '').trim();
        if (!area || area === 'Unknown') return;

        if (country) {
          areaMap[area] = country;
          areaMap[area.toLowerCase()] = country;
          areaMap[country.toLowerCase()] = country;
        }

        if (!seen.has(area)) {
          seen.add(area);
          dedupedAreas.push(area);
        }
      });

      areaToCountryRef.current = areaMap;
      dispatch({ type: 'SET_CATEGORIES', payload: categories });
      dispatch({ type: 'SET_AREAS', payload: dedupedAreas });
    } catch {
      // Categories and areas degrade gracefully without blocking recipes
    }
  }, []);

  useEffect(() => {
    fetchCategoriesAndAreas();
  }, [fetchCategoriesAndAreas]);

  const fetchRecipeByName = useCallback(
    async (name) => {
      const reqId = ++detailReqIdRef.current;
      dispatch({ type: 'SET_DETAIL_LOADING' });
      try {
        const cleaned = (name || '').trim();
        let meals = [];

        if (/^\d{4,7}$/.test(cleaned)) {
          meals = await getMealById(cleaned);
        } else {
          meals = await getMealRecipe(cleaned);

          if (meals.length === 0) {
            const aliasId = FEATURED_RECIPE_FALLBACK_IDS[cleaned.toLowerCase()];
            if (aliasId) {
              meals = await getMealById(aliasId);
            }
          }

          if (meals.length === 0 && cleaned.includes(' ')) {
            const words = cleaned
              .split(/\s+/)
              .map((w) => w.replace(/[^a-zA-Z0-9'-]/g, ''))
              .filter((w) => w.length >= 3);

            // Try distinctive dish words first (e.g. "Margherita" before "Pizza", "Biryani" before "Chicken")
            const distinctive = words.filter((w) => !GENERIC_DISH_WORDS.has(w.toLowerCase()));
            const candidates = [...distinctive.reverse(), ...words.filter((w) => GENERIC_DISH_WORDS.has(w.toLowerCase()))];

            for (const term of candidates) {
              const found = await getMealRecipe(term);
              if (found.length > 0) {
                meals = found;
                break;
              }
            }
          }
        }

        if (reqId !== detailReqIdRef.current) return;

        const picked = meals[0] || null;
        if (picked) {
          recordRecent(picked);
        }
        dispatch({ type: 'SET_RECIPE', payload: picked });
      } catch (error) {
        if (reqId !== detailReqIdRef.current) return;
        dispatch({
          type: 'SET_DETAIL_ERROR',
          payload: error.message || 'Unable to load recipe details.',
        });
      }
    },
    [recordRecent]
  );

  const fetchRandomRecipe = useCallback(async () => {
    try {
      return await getRandomMeal();
    } catch {
      return null;
    }
  }, []);

  const setSearchTerm = useCallback((term) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  }, []);

  const handleSearchedMeal = useCallback(
    async (searchTerm) => {
      const trimmed = (searchTerm || '').trim();
      dispatch({ type: 'SET_SEARCH', payload: searchTerm });

      if (trimmed !== '') {
        const reqId = ++listReqIdRef.current;
        dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
        dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
        dispatch({ type: 'SET_HAS_SEARCHED', payload: true });
        dispatch({ type: 'SET_LOADING' });
        try {
          const meals = await getMealRecipe(trimmed);
          if (reqId !== listReqIdRef.current) return;
          dispatch({ type: 'SET_RECIPES', payload: meals });
        } catch (error) {
          if (reqId !== listReqIdRef.current) return;
          dispatch({ type: 'SET_ERROR', payload: error.message || 'Search failed.' });
        }
      } else {
        dispatch({ type: 'SET_HAS_SEARCHED', payload: false });
        dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
        dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
        await fetchRecipes();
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

      const reqId = ++listReqIdRef.current;
      dispatch({ type: 'SET_LOADING' });
      try {
        const meals = await getMealsByCategory(category);
        if (reqId !== listReqIdRef.current) return;
        const annotated = meals.map((m) => ({
          ...m,
          strCategory: m.strCategory || category,
        }));
        dispatch({ type: 'SET_RECIPES', payload: annotated });
      } catch (error) {
        if (reqId !== listReqIdRef.current) return;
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

      const reqId = ++listReqIdRef.current;
      dispatch({ type: 'SET_LOADING' });
      try {
        const mappedCountry =
          areaToCountryRef.current[area] || areaToCountryRef.current[area.toLowerCase()];
        const meals = await getMealsByArea(area, mappedCountry);
        if (reqId !== listReqIdRef.current) return;
        const annotated = meals.map((m) => ({
          ...m,
          strArea: m.strArea || area,
        }));
        dispatch({ type: 'SET_RECIPES', payload: annotated });
      } catch (error) {
        if (reqId !== listReqIdRef.current) return;
        dispatch({
          type: 'SET_ERROR',
          payload: error.message || `Unable to load ${area} cuisine.`,
        });
      }
    },
    [fetchRecipes]
  );

  const resetFilters = useCallback(async () => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'All' });
    dispatch({ type: 'SET_SELECTED_AREA', payload: 'All' });
    dispatch({ type: 'SET_SEARCH', payload: '' });
    dispatch({ type: 'SET_HAS_SEARCHED', payload: false });
    dispatch({ type: 'SET_ORDER', payload: '' });
    await fetchRecipes();
  }, [fetchRecipes]);

  const filteredRecipes = useMemo(() => {
    const safeRecipes = Array.isArray(state.recipes) ? state.recipes : [];
    if (!state.order) return safeRecipes;
    return [...safeRecipes].sort((a, b) =>
      state.order === 'ASC'
        ? (a.strMeal || '').localeCompare(b.strMeal || '')
        : (b.strMeal || '').localeCompare(a.strMeal || '')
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
      filteredRecipes,
      fetchRecipes,
      fetchRecipeByName,
      fetchRandomRecipe,
      fetchCategoriesAndAreas,
      handleCategorySelect,
      handleAreaSelect,
      resetFilters,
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
      filteredRecipes,
      fetchRecipes,
      fetchRecipeByName,
      fetchRandomRecipe,
      fetchCategoriesAndAreas,
      handleCategorySelect,
      handleAreaSelect,
      resetFilters,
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