const BASE_URL = 'https://www.themealdb.com/api/json/v1/1/';
const DEFAULT_TIMEOUT_MS = 15000;

async function fetchJson(endpoint, { timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Recipe service responded with status ${response.status}.`);
    }

    return await response.json();
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out while loading recipes. Please try again.', { cause: err });
    }
    throw err instanceof Error ? err : new Error('Unable to reach the recipe service.', { cause: err });
  } finally {
    window.clearTimeout(timer);
  }
}

export const getMealsRecipes = async () => {
  const primary = await fetchJson('search.php?s=A');
  if (Array.isArray(primary?.meals) && primary.meals.length > 0) {
    return primary.meals;
  }
  const fallback = await fetchJson('search.php?s=');
  return Array.isArray(fallback?.meals) ? fallback.meals : [];
};

export const getMealRecipe = async (name) => {
  const data = await fetchJson(`search.php?s=${encodeURIComponent(name)}`);
  return Array.isArray(data?.meals) ? data.meals : [];
};

export const getMealById = async (id) => {
  const data = await fetchJson(`lookup.php?i=${encodeURIComponent(id)}`);
  return Array.isArray(data?.meals) ? data.meals : [];
};

export const getRandomMeal = async () => {
  const data = await fetchJson('random.php');
  return Array.isArray(data?.meals) && data.meals[0] ? data.meals[0] : null;
};

export const getMealCategories = async () => {
  const data = await fetchJson('categories.php');
  return Array.isArray(data?.categories) ? data.categories : [];
};

export const getMealAreas = async () => {
  const data = await fetchJson('list.php?a=list');
  return Array.isArray(data?.meals) ? data.meals : [];
};

export const getMealsByCategory = async (category) => {
  const data = await fetchJson(`filter.php?c=${encodeURIComponent(category)}`);
  return Array.isArray(data?.meals) ? data.meals : [];
};

// TheMealDB's filter.php?a= endpoint matches strCountry reliably for regions where
// demonym names (e.g. "Indian", "French", "Afghan") return empty arrays.
export const getMealsByArea = async (area, country) => {
  const primaryQuery = country || area;
  const primary = await fetchJson(`filter.php?a=${encodeURIComponent(primaryQuery)}`);
  if (Array.isArray(primary?.meals) && primary.meals.length > 0) {
    return primary.meals;
  }

  if (area && area !== primaryQuery) {
    const secondary = await fetchJson(`filter.php?a=${encodeURIComponent(area)}`);
    return Array.isArray(secondary?.meals) ? secondary.meals : [];
  }

  return [];
};
