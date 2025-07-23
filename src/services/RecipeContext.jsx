/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useReducer, useTransition } from "react";
import { getMealCategories, getMealRecipe, getMealsRecipes } from "./ApiData";

const initialState = {
    recipes: [],
    recipe: null,
    search: '',
    hasSearched: false,
    categories: [],
    selectedCategory: 'All',
    order: '',
    show: false,
    isLoading: false,
    error: null
}

const recipeReducer = (state, action) => {
    switch(action.type){
        case "SET_RECIPES":
            return {
                ...state,
                recipes: action.payload,
                isLoading: false,
                error: null
            }
        case "SET_RECIPE":
            return {
                ...state,
                recipe: action.payload,
                isLoading: false,
                error: null
            }
        case "SET_SEARCH":
            return {
                ...state,
                search: action.payload
            }
        case "SET_HAS_SEARCHED":
            return {
                ...state,
                hasSearched: action.payload
            }
        case "SET_CATEGORIES":
            return {
                ...state,
                categories: action.payload,
                isLoading: false,
                error: null
            }
        case "SET_SELECTED_CATEGORY":
            return {
                ...state,
                selectedCategory: action.payload
            }
        case "SET_ORDER":
            return {
                ...state,
                order: action.payload
            }
        case "SET_SHOW":
            return {
                ...state,
                show: action.payload
            }
        case "SET_LOADING":
            return {
                ...state,
                isLoading: true,
                error: null
            }
        case "SET_ERROR":
            return {
                ...state,
                error: action.payload,
                isLoading: false
            }
        default:
            return state;
    }
}

export const RecipeContext = createContext()

export const RecipeProvider = ({children}) => {

    const [state, dispatch] = useReducer(recipeReducer, initialState)
    const [isPending, startTransition] = useTransition()

    // Fetch recipes
    const fetchRecipes = useCallback(async () => {
            dispatch({ type: "SET_LOADING" })
           try {
                const res = await getMealsRecipes()
                startTransition(() => {
                    dispatch({ type: "SET_RECIPES", payload: res.data.meals })
                })
            } catch (error) {
                dispatch({ type: "SET_ERROR", payload: error.message })
            }
        } , [])

    useEffect(() => {
        fetchRecipes()
    }, [fetchRecipes])

    //fetch individual recipe
    const fetchRecipeByName = useCallback(async (name) => {
        dispatch({ type: "SET_LOADING" })
        try {
            const res = await getMealRecipe(name)
            startTransition(() => {
                dispatch({ type: "SET_RECIPE", payload: res.data.meals[0] })
            })
        } catch (error) {
            dispatch({ type: "SET_ERROR", payload: error.message })
        }
    } , [])

    const setSearchTerm = useCallback((term) => {
        dispatch({ type: "SET_SEARCH", payload: term })
    }, [])

    // Handle searched meal
    const handleSearchedMeal = useCallback((searchTerm) => {

        dispatch({ type: "SET_SEARCH", payload: searchTerm })
        if (searchTerm.trim() !== '') {
            dispatch({ type: "SET_LOADING" })
            getMealRecipe(searchTerm)
                .then(res => {
                    startTransition(() => {
                        dispatch({ type: "SET_RECIPES", payload: res.data.meals })
                        dispatch({ type: "SET_HAS_SEARCHED", payload: true })
                    })
                    
                })
                .catch(error => {
                    dispatch({ type: "SET_ERROR", payload: error.message })
                })
        } else {
            fetchRecipes()
            dispatch({ type: "SET_HAS_SEARCHED", payload: false })
        }
    }, [fetchRecipes])


    //fetch categories
    const fetchCategories = useCallback(async () => {
        dispatch({ type: "SET_LOADING" })
        try {
            const res = await getMealCategories()
            startTransition(() => {
                dispatch({ type: "SET_CATEGORIES", payload: res.data.categories })
            })
        } catch (error) {
            dispatch({ type: "SET_ERROR", payload: error.message })
        }
    }, [])

    useEffect(() => {
        fetchCategories()
    }, [fetchCategories])

    // Handle category selection
    const handleCategorySelect = useCallback((category) => {
        dispatch({ type: "SET_SELECTED_CATEGORY", payload: category })
    }, [])

    //catogory selected data
    const filteredRecipes = useMemo(() => {
        if (state.selectedCategory === 'All') {
            return state.recipes;
        }
        return state.recipes.filter(recipe => recipe.strCategory === state.selectedCategory);
    }, [state.recipes, state.selectedCategory]);

    // Sort recipes based on order
    const handleOrderChange = useCallback((order) => {

        dispatch({ type: "SET_ORDER", payload: order });
        const sortedRecipes = [...state.recipes].sort((a, b) => {
                if (order === 'ASC') {
                    return a.strMeal.localeCompare(b.strMeal);
                } else {
                    return b.strMeal.localeCompare(a.strMeal);
                }
            });
            dispatch({ type: "SET_RECIPES", payload: sortedRecipes });

    }, [state.recipes]);

    // hamburger menu toggle
    const handleButtonToggle = useCallback(() => {
        dispatch({ type: "SET_SHOW", payload: !state.show });
    }, [state.show]);

    const contextValues = useMemo(() => ({
       state,
       isPending,
       filteredRecipes,
       fetchRecipeByName,
       handleCategorySelect,
       fetchCategories,
       handleOrderChange,
       handleSearchedMeal,
       setSearchTerm,
       handleButtonToggle
    }), [
        state, 
        isPending,
        filteredRecipes,
        fetchRecipeByName,
        fetchCategories,
        handleCategorySelect,
        handleOrderChange,
        handleSearchedMeal,
        setSearchTerm,
        handleButtonToggle
    ])

    return (
        <RecipeContext.Provider value={contextValues}>
            {children}
        </RecipeContext.Provider>
    )
}