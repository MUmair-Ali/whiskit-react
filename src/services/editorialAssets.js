import pizzaImg from '../assets/images/dish_pizza_margherita_1798645021035.jpg';
import biryaniImg from '../assets/images/dish_chicken_biryani_1798645020770.jpg';
import butterChickenImg from '../assets/images/dish_butter_chicken_1798645020915.jpg';
import kitchenCraftImg from '../assets/images/editorial_kitchen_craft_1798645021751.jpg';
import heroTableImg from '../assets/images/editorial_hero_table_1798714130936.jpg';
import prepIngredientsImg from '../assets/images/editorial_prep_ingredients_1798714130948.jpg';
import heroCinemaOilImg from '../assets/images/hero_cinema_oil_1798727103230.jpg';
import heroCinemaPrepImg from '../assets/images/hero_cinema_prep_1798727103478.jpg';
import heroCinemaPlatingImg from '../assets/images/hero_cinema_plating_1798727103567.jpg';
import cookbookCoverImg from '../assets/images/cookbook_featured_cover_1798727104711.jpg';
import footerTableImg from '../assets/images/footer_table_spread_1798727104401.jpg';
import highlightsData from '../api/highlights.json';

const imageMap = {
  'Pizza Margherita': pizzaImg,
  'Chicken Biryani': biryaniImg,
  'Butter Chicken': butterChickenImg,
};

export const editorialHeroImage = heroTableImg;
export const editorialPrepImage = prepIngredientsImg;
export const editorialCraftImage = kitchenCraftImg;
export const cookbookCoverImage = cookbookCoverImg;
export const footerSpreadImage = footerTableImg;

export const heroCinemaFrames = [
  {
    src: heroCinemaOilImg,
    alt: 'Golden olive oil pouring into a seasoned cast-iron pan with garlic and rosemary',
    caption: 'Scene I — Warm olive oil, crushed garlic & rosemary',
    kbClass: 'hero-kb-a',
  },
  {
    src: heroCinemaPrepImg,
    alt: 'Hands slicing heirloom tomatoes and fresh basil on a walnut cutting board',
    caption: 'Scene II — Heirloom tomatoes & basil prepped by hand',
    kbClass: 'hero-kb-b',
  },
  {
    src: heroCinemaPlatingImg,
    alt: 'Rich herb tomato sauce poured over fresh tagliatelle with curling steam',
    caption: 'Scene III — Handmade tagliatelle finished with warm sauce',
    kbClass: 'hero-kb-a',
  },
];

export const curatedHighlights = highlightsData.map((item) => ({
  ...item,
  image: imageMap[item.name] || heroTableImg,
}));
