import pizzaImg from '../assets/images/dish_pizza_margherita_1798645021035.jpg';
import biryaniImg from '../assets/images/dish_chicken_biryani_1798645020770.jpg';
import butterChickenImg from '../assets/images/dish_butter_chicken_1798645020915.jpg';
import kitchenCraftImg from '../assets/images/editorial_kitchen_craft_1798645021751.jpg';
import highlightsData from '../api/highlights.json';

const imageMap = {
  'Pizza Margherita': pizzaImg,
  'Chicken Biryani': biryaniImg,
  'Butter Chicken': butterChickenImg,
};

export const editorialCraftImage = kitchenCraftImg;

export const curatedHighlights = highlightsData.map((item) => ({
  ...item,
  image: imageMap[item.name] || kitchenCraftImg,
}));
