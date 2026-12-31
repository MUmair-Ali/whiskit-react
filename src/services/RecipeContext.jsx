/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useReducer, useTransition } from "react";
import { getMealCategories, getMealRecipe, getMealsRecipes } from "./ApiData";

const FAVORITES_KEY = "whiskit_saved_recipes_v1";

function loadInitialFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const initialState = {
  recipes: [],
  recipe: null,
  search: "",
  hasSearched: false,
  categories: [],
  selectedCategory: "All",
  order: "",
  show: false,
  isLoading: false,
  isDetailLoading: false,
  error: null,
  favorites: loadInitialFavorites(),
};

const recipeReducer = (state, action) => {
  switch (action.type) {
    case "SET_RECIPES":
      return {
        ...state,
        recipes: Array.isArray(action.payload) ? action.payload : [],
        isLoading: false,
        error: null,
      };
    case "SET_RECIPE":
      return {
        ...state,
        recipe: action.payload || null,
        isDetailLoading: false,
        error: null,
      };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_HAS_SEARCHED":
      return { ...state, hasSearched: action.payload };
    case "SET_CATEGORIES":
      return {
        ...state,
        categories: Array.isArray(action.payload) ? action.payload : [],
        error: null,
      };
    case "SET_SELECTED_CATEGORY":
      return { ...state, selectedCategory: action.payload };
    case "SET_ORDER":
      return { ...state, order: action.payload };
    case "SET_SHOW":
      return { ...state, show: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: true, error: null };
    case "SET_DETAIL_LOADING":
      return { ...state, isDetailLoading: true, recipe: null, error: null };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        isLoading: false,
        isDetailLoading: false,
      };
    case "SET_FAVORITES":
      return { ...state, favorites: action.payload };
    default:
      return state;
  }
};

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(recipeReducer, initialState);
  const [isPending, startTransition] = useTransition();

  const fetchRecipes = useCallback(async () => {
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await getMealsRecipes();
      const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
      startTransition(() => {
        dispatch({ type: "SET_RECIPES", payload: meals });
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message || "Unable to load recipes." });
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const fetchRecipeByName = useCallback(async (name) => {
    dispatch({ type: "SET_DETAIL_LOADING" });
    try {
      const cleaned = (name || "").trim();
      const res = await getMealRecipe(encodeURIComponent(cleaned));
      let meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];

      if (meals.length === 0 && cleaned.includes(" ")) {
        const parts = cleaned.split(/\s+/).filter(Boolean);
        const fallbackTerm = parts[parts.length - 1];
        if (fallbackTerm && fallbackTerm.length >= 3) {
          const fallbackRes = await getMealRecipe(encodeURIComponent(fallbackTerm));
          meals = Array.isArray(fallbackRes?.data?.meals) ? fallbackRes.data.meals : [];
        }
      }

      startTransition(() => {
        dispatch({ type: "SET_RECIPE", payload: meals[0] || null });
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message || "Unable to load recipe details." });
    }
  }, []);

  const setSearchTerm = useCallback((term) => {
    dispatch({ type: "SET_SEARCH", payload: term });
  }, []);

  const handleSearchedMeal = useCallback(
    (searchTerm) => {
      const trimmed = (searchTerm || "").trim();
      dispatch({ type: "SET_SEARCH", payload: searchTerm });
      if (trimmed !== "") {
        dispatch({ type: "SET_LOADING" });
        getMealRecipe(encodeURIComponent(trimmed))
          .then((res) => {
            const meals = Array.isArray(res?.data?.meals) ? res.data.meals : [];
            startTransition(() => {
              dispatch({ type: "SET_RECIPES", payload: meals });
              dispatch({ type: "SET_HAS_SEARCHED", payload: true });
            });
          })
          .catch((error) => {
            dispatch({ type: "SET_ERROR", payload: error.message || "Search failed." });
          });
      } else {
        dispatch({ type: "SET_HAS_SEARCHED", payload: false });
        dispatch({ type: "SET_SELECTED_CATEGORY", payload: "All" });
        fetchRecipes();
      }
    },
    [fetchRecipes]
  );

  const fetchCategories = useCallback(async () => {
    try {
      const res = await getMealCategories();
      const categories = Array.isArray(res?.data?.categories) ? res.data.categories : [];
      startTransition(() => {
        dispatch({ type: "SET_CATEGORIES", payload: categories });
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message || "Unable to load categories." });
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleCategorySelect = useCallback((category) => {
    dispatch({ type: "SET_SELECTED_CATEGORY", payload: category });
  }, []);

  const filteredRecipes = useMemo(() => {
    const safeRecipes = Array.isArray(state.recipes) ? state.recipes : [];
    const byCategory =
      state.selectedCategory === "All"
        ? safeRecipes
        : safeRecipes.filter((recipe) => recipe.strCategory === state.selectedCategory);

    if (!state.order) return byCategory;
    return [...byCategory].sort((a, b) =>
      state.order === "ASC"
        ? a.strMeal.localeCompare(b.strMeal)
        : b.strMeal.localeCompare(a.strMeal)
    );
  }, [state.recipes, state.selectedCategory, state.order]);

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
              strCategory: meal.strCategory,
              strArea: meal.strArea,
              strTags: meal.strTags || null,
            },
            ...state.favorites,
          ];
      dispatch({ type: "SET_FAVORITES", payload: next });
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
    },
    [state.favorites]
  );

  const isFavorite = useCallback(
    (idMeal) => state.favorites.some((item) => item.idMeal === idMeal),
    [state.favorites]
  );

  const handleOrderChange = useCallback((order) => {
    dispatch({ type: "SET_ORDER", payload: order });
  }, []);

  const handleButtonToggle = useCallback(() => {
    dispatch({ type: "SET_SHOW", payload: !state.show });
  }, [state.show]);

  const setMenuOpen = useCallback((open) => {
    dispatch({ type: "SET_SHOW", payload: open });
  }, []);

  const contextValues = useMemo(
    () => ({
      state,
      isPending,
      filteredRecipes,
      fetchRecipes,
      fetchRecipeByName,
      handleCategorySelect,
      fetchCategories,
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
      fetchCategories,
      handleCategorySelect,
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