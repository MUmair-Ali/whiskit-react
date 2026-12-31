import pizzaImg from '../assets/images/dish_pizza_margherita_1798645021035.jpg';
import biryaniImg from '../assets/images/dish_chicken_biryani_1798645020770.jpg';
import butterChickenImg from '../assets/images/dish_butter_chicken_1798645020915.jpg';
import kitchenCraftImg from '../assets/images/editorial_kitchen_craft_1798645021751.jpg';
import heroTableImg from '../assets/images/editorial_hero_table_1798714130936.jpg';
import prepIngredientsImg from '../assets/images/editorial_prep_ingredients_1798714130948.jpg';
import highlightsData from '../api/highlights.json';

const imageMap = {
  'Pizza Margherita': pizzaImg,
  'Chicken Biryani': biryaniImg,
  'Butter Chicken': butterChickenImg,
};

export const editorialHeroImage = heroTableImg;
export const editorialPrepImage = prepIngredientsImg;
export const editorialCraftImage = kitchenCraftImg;

export const curatedHighlights = highlightsData.map((item) => ({
  ...item,
  image: imageMap[item.name] || heroTableImg,
}));
