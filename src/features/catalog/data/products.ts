import type { CategoryId, NutritionInfo, Product } from '../types';
import { roundCurrency } from '../../../utils/currency';
import { CATEGORY_MAP } from './categories';

interface ProductSeed {
  name: string;
  brand: string;
  price: number;
  unit: string;
  emoji: string;
  organic?: boolean;
  discount?: boolean;
  featured?: boolean;
  outOfStock?: boolean;
  calories?: number;
  protein?: string;
  carbs?: string;
  fat?: string;
}

const CATEGORY_SEEDS: Record<CategoryId, readonly ProductSeed[]> = {
  'fruits-veg': [
    { name: 'Honeycrisp Apples', brand: 'Orchard Valley', price: 4.99, unit: '2 lb bag', emoji: '🍎', organic: true, featured: true, calories: 95, carbs: '25g' },
    { name: 'Hass Avocados', brand: 'SunRipe Farms', price: 5.49, unit: '4 count', emoji: '🥑', organic: true, discount: true, featured: true, calories: 240, fat: '22g' },
    { name: 'Organic Baby Spinach', brand: 'GreenLeaf', price: 3.79, unit: '5 oz clamshell', emoji: '🥬', organic: true, calories: 20, protein: '2g' },
    { name: 'Ripe Cavendish Bananas', brand: 'TropiFresh', price: 1.69, unit: '2 lb bunch', emoji: '🍌', calories: 105, carbs: '27g' },
    { name: 'Sweet Strawberries', brand: 'BerryPatch', price: 4.49, unit: '16 oz', emoji: '🍓', discount: true, featured: true, calories: 50, carbs: '12g' },
    { name: 'Vine-Ripened Tomatoes', brand: 'FreshField', price: 3.29, unit: '1.5 lb', emoji: '🍅', calories: 35, carbs: '7g' },
    { name: 'Organic Blueberries', brand: 'BerryPatch', price: 4.99, unit: '6 oz', emoji: '🫐', organic: true, calories: 80, carbs: '21g' },
    { name: 'Persian Cucumbers', brand: 'CrispHarvest', price: 2.99, unit: '1 lb', emoji: '🥒', calories: 16, carbs: '4g' },
    { name: 'Rainbow Bell Peppers', brand: 'SunRipe Farms', price: 4.29, unit: '3 pack', emoji: '🫑', discount: true, calories: 35, carbs: '7g' },
    { name: 'Fresh Broccoli Crowns', brand: 'GreenLeaf', price: 2.49, unit: '1 lb', emoji: '🥦', organic: true, calories: 55, protein: '4g' },
    { name: 'Sweet Baby Carrots', brand: 'CrispHarvest', price: 2.19, unit: '1 lb bag', emoji: '🥕', calories: 35, carbs: '8g' },
    { name: 'Navel Oranges', brand: 'CitrusGrove', price: 4.59, unit: '3 lb bag', emoji: '🍊', discount: true, calories: 70, carbs: '18g' },
    { name: 'Red Seedless Grapes', brand: 'Vineyard Select', price: 5.29, unit: '2 lb', emoji: '🍇', calories: 104, carbs: '27g' },
    { name: 'Yukon Gold Potatoes', brand: 'EarthRoots', price: 3.99, unit: '3 lb bag', emoji: '🥔', calories: 110, carbs: '26g' },
    { name: 'Sweet Yellow Onions', brand: 'EarthRoots', price: 2.49, unit: '2 lb bag', emoji: '🧅', calories: 45, carbs: '11g' },
    { name: 'Fresh Garlic Bulbs', brand: 'FreshField', price: 1.99, unit: '3 count', emoji: '🧄', calories: 13, carbs: '3g' },
    { name: 'Ataulfo Mangoes', brand: 'TropiFresh', price: 3.99, unit: '2 count', emoji: '🥭', discount: true, calories: 135, carbs: '35g' },
    { name: 'Organic Romaine Hearts', brand: 'GreenLeaf', price: 3.49, unit: '3 count', emoji: '🥗', organic: true, calories: 15, carbs: '3g' },
    { name: 'Fresh Meyer Lemons', brand: 'CitrusGrove', price: 3.29, unit: '1 lb bag', emoji: '🍋', calories: 20, carbs: '6g' },
    { name: 'Cremini Mushrooms', brand: 'Woodland Farms', price: 3.59, unit: '8 oz', emoji: '🍄', outOfStock: true, calories: 20, protein: '3g' },
  ],
  'dairy-eggs': [
    { name: 'Pasture-Raised Large Eggs', brand: 'Meadowbrook', price: 5.99, unit: '12 count', emoji: '🥚', organic: true, featured: true, calories: 70, protein: '6g', fat: '5g' },
    { name: 'Organic Whole Milk', brand: 'Horizon Pastures', price: 4.89, unit: '64 fl oz', emoji: '🥛', organic: true, discount: true, featured: true, calories: 150, protein: '8g', fat: '8g' },
    { name: 'Plain Greek Yogurt', brand: 'Aegean Creamery', price: 5.49, unit: '32 oz tub', emoji: '🍨', protein: '18g', calories: 100, carbs: '6g' },
    { name: 'Grass-Fed Salted Butter', brand: 'Emerald Isle', price: 4.79, unit: '8 oz', emoji: '🧈', discount: true, calories: 100, fat: '11g' },
    { name: 'Aged Sharp Cheddar', brand: 'Vermont Craft', price: 5.29, unit: '8 oz block', emoji: '🧀', featured: true, calories: 110, protein: '7g', fat: '9g' },
    { name: 'Unsweetened Almond Milk', brand: 'NutriBlend', price: 3.49, unit: '64 fl oz', emoji: '🥛', calories: 30, fat: '2.5g' },
    { name: 'Fresh Mozzarella Pearls', brand: 'Bella Formaggio', price: 4.99, unit: '8 oz', emoji: '🧀', calories: 80, protein: '6g', fat: '6g' },
    { name: 'Barista Oat Milk', brand: 'OatCraft', price: 4.29, unit: '32 fl oz', emoji: '🥛', discount: true, calories: 120, carbs: '16g' },
    { name: 'Small Curd Cottage Cheese', brand: 'Meadowbrook', price: 3.99, unit: '16 oz', emoji: '🥣', calories: 90, protein: '13g' },
    { name: 'Cultured Sour Cream', brand: 'Meadowbrook', price: 2.79, unit: '16 oz', emoji: '🥣', calories: 60, fat: '5g' },
    { name: 'Organic Heavy Whipping Cream', brand: 'Horizon Pastures', price: 4.49, unit: '16 fl oz', emoji: '🥛', organic: true, calories: 50, fat: '5g' },
    { name: 'Parmigiano Reggiano Wedge', brand: 'Bella Formaggio', price: 7.99, unit: '6 oz', emoji: '🧀', discount: true, calories: 110, protein: '10g' },
    { name: 'Vanilla Bean Kefir', brand: 'BioCulture', price: 4.19, unit: '32 fl oz', emoji: '🥛', organic: true, calories: 140, protein: '10g' },
    { name: 'Whipped Cream Cheese', brand: 'Vermont Craft', price: 3.49, unit: '8 oz', emoji: '🧀', calories: 70, fat: '7g' },
    { name: 'Greek Honey Yogurt Cups', brand: 'Aegean Creamery', price: 5.29, unit: '4 x 5.3 oz', emoji: '🍯', calories: 150, protein: '12g' },
    { name: 'Free-Range Quail Eggs', brand: 'Meadowbrook', price: 4.59, unit: '18 count', emoji: '🥚', outOfStock: true, calories: 70, protein: '6g' },
    { name: 'Goat Cheese Crumbles', brand: 'Chèvre Artisans', price: 4.69, unit: '4 oz', emoji: '🧀', calories: 75, protein: '5g' },
    { name: 'Plant-Based Cheddar Slices', brand: 'GreenDairy', price: 4.49, unit: '7 oz', emoji: '🧀', calories: 60, fat: '5g' },
    { name: 'Cold Foam Sweet Creamer', brand: 'OatCraft', price: 4.29, unit: '28 fl oz', emoji: '☕', calories: 40, carbs: '5g' },
    { name: 'French Style Brie Wheel', brand: 'Chèvre Artisans', price: 6.49, unit: '8 oz', emoji: '🧀', discount: true, calories: 100, fat: '8g' },
  ],
  bakery: [
    { name: 'Country Sourdough Boule', brand: 'Artisan Hearth', price: 5.49, unit: '24 oz loaf', emoji: '🍞', featured: true, calories: 130, carbs: '26g' },
    { name: 'All-Butter Croissants', brand: 'Boulangerie Co', price: 5.99, unit: '4 count', emoji: '🥐', discount: true, featured: true, calories: 240, fat: '13g' },
    { name: 'Everything Sesame Bagels', brand: 'Brooklyn Kettle', price: 4.49, unit: '6 count', emoji: '🥯', calories: 250, carbs: '48g' },
    { name: 'French Crusty Baguette', brand: 'Artisan Hearth', price: 3.49, unit: '12 oz', emoji: '🥖', calories: 140, carbs: '28g' },
    { name: 'Sprouted Whole Grain Bread', brand: 'Harvest Mill', price: 5.29, unit: '22 oz loaf', emoji: '🍞', organic: true, calories: 110, protein: '5g' },
    { name: 'Cinnamon Brioche Buns', brand: 'Boulangerie Co', price: 4.99, unit: '4 count', emoji: '🥐', discount: true, calories: 260, carbs: '38g' },
    { name: 'Rosemary Sea Salt Focaccia', brand: 'Artisan Hearth', price: 4.79, unit: '14 oz', emoji: '🫓', calories: 160, carbs: '24g' },
    { name: 'Multigrain English Muffins', brand: 'Harvest Mill', price: 3.89, unit: '6 count', emoji: '🥯', calories: 130, carbs: '25g' },
    { name: 'Stone-Baked Pita Bread', brand: 'Mediterranean Bake', price: 3.49, unit: '6 count', emoji: '🫓', calories: 150, carbs: '30g' },
    { name: 'Blueberry Crumb Muffins', brand: 'Boulangerie Co', price: 4.99, unit: '4 count', emoji: '🧁', discount: true, calories: 310, carbs: '44g' },
    { name: 'Garlic Herb Naan', brand: 'Tandoor Kitchen', price: 3.99, unit: '4 pack', emoji: '🫓', calories: 210, carbs: '36g' },
    { name: 'Brioche Burger Buns', brand: 'Artisan Hearth', price: 4.29, unit: '4 count', emoji: '🍔', calories: 160, carbs: '27g' },
    { name: 'Soft Flour Tortillas', brand: 'Sonora Bakery', price: 3.29, unit: '10 count', emoji: '🌯', calories: 140, carbs: '24g' },
    { name: 'Dark Rye Sandwich Loaf', brand: 'Harvest Mill', price: 4.69, unit: '18 oz', emoji: '🍞', calories: 120, carbs: '22g' },
    { name: 'Chocolate Babka Loaf', brand: 'Brooklyn Kettle', price: 6.99, unit: '16 oz', emoji: '🍰', featured: true, calories: 280, carbs: '35g' },
    { name: 'Gluten-Free Seeded Bread', brand: 'PureGrain', price: 6.49, unit: '16 oz', emoji: '🍞', outOfStock: true, calories: 130, carbs: '20g' },
    { name: 'Pretzel Slider Rolls', brand: 'Boulangerie Co', price: 4.49, unit: '8 count', emoji: '🥨', calories: 150, carbs: '28g' },
    { name: 'Cinnamon Raisin Bagels', brand: 'Brooklyn Kettle', price: 4.49, unit: '6 count', emoji: '🥯', discount: true, calories: 260, carbs: '52g' },
    { name: 'Honey Cornbread Squares', brand: 'Southern Crumb', price: 4.29, unit: '6 count', emoji: '🧇', calories: 190, carbs: '29g' },
    { name: 'Almond Flour Flatbreads', brand: 'PureGrain', price: 5.49, unit: '6 count', emoji: '🫓', organic: true, calories: 120, protein: '4g' },
  ],
  'meat-seafood': [
    { name: 'Wild Alaskan Salmon Fillet', brand: 'OceanCatch', price: 12.99, unit: '1 lb', emoji: '🐟', featured: true, discount: true, calories: 210, protein: '28g', fat: '10g' },
    { name: 'Organic Chicken Breast', brand: 'Prairie Crest', price: 8.49, unit: '1.25 lb', emoji: '🍗', organic: true, featured: true, calories: 165, protein: '31g', fat: '3.5g' },
    { name: 'Grass-Fed Ground Beef', brand: 'RanchReserve', price: 7.99, unit: '1 lb (85/15)', emoji: '🥩', discount: true, calories: 240, protein: '21g', fat: '17g' },
    { name: 'Raw Jumbo Gulf Shrimp', brand: 'OceanCatch', price: 11.49, unit: '1 lb', emoji: '🍤', calories: 100, protein: '21g', fat: '1.5g' },
    { name: 'Uncured Applewood Bacon', brand: 'Smokehouse Co', price: 6.99, unit: '12 oz', emoji: '🥓', calories: 90, protein: '6g', fat: '7g' },
    { name: 'Center-Cut Pork Chops', brand: 'Prairie Crest', price: 7.49, unit: '1.2 lb', emoji: '🥩', calories: 190, protein: '26g', fat: '9g' },
    { name: 'Lean Ground Turkey', brand: 'Prairie Crest', price: 5.99, unit: '1 lb', emoji: '🍗', discount: true, calories: 170, protein: '22g', fat: '8g' },
    { name: 'Grass-Fed Ribeye Steak', brand: 'RanchReserve', price: 16.99, unit: '12 oz', emoji: '🥩', featured: true, calories: 290, protein: '24g', fat: '21g' },
    { name: 'Atlantic Cod Fillets', brand: 'OceanCatch', price: 10.49, unit: '1 lb', emoji: '🐟', calories: 105, protein: '23g', fat: '1g' },
    { name: 'Sweet Italian Chicken Sausage', brand: 'Smokehouse Co', price: 6.29, unit: '14 oz', emoji: '🌭', calories: 160, protein: '17g', fat: '9g' },
    { name: 'Wild Sea Scallops', brand: 'OceanCatch', price: 15.99, unit: '12 oz', emoji: '🐚', outOfStock: true, calories: 95, protein: '18g' },
    { name: 'Free-Range Chicken Thighs', brand: 'Prairie Crest', price: 6.49, unit: '1.5 lb', emoji: '🍗', organic: true, calories: 210, protein: '24g', fat: '12g' },
    { name: 'Cold-Smoked Atlantic Salmon', brand: 'Nordic Sea', price: 9.99, unit: '4 oz', emoji: '🐟', discount: true, calories: 110, protein: '16g' },
    { name: 'Grass-Fed Beef Meatballs', brand: 'RanchReserve', price: 7.29, unit: '14 oz', emoji: '🧆', calories: 220, protein: '18g', fat: '14g' },
    { name: 'Oven-Roasted Turkey Breast', brand: 'DeliCraft', price: 6.49, unit: '8 oz', emoji: '🥪', calories: 60, protein: '12g' },
    { name: 'Garlic Herb Pork Tenderloin', brand: 'Smokehouse Co', price: 8.99, unit: '1.25 lb', emoji: '🥩', calories: 150, protein: '25g', fat: '4g' },
    { name: 'Yellowfin Tuna Steaks', brand: 'OceanCatch', price: 13.49, unit: '12 oz', emoji: '🐟', discount: true, calories: 130, protein: '29g' },
    { name: 'Plant-Based Burger Patties', brand: 'GreenGrill', price: 6.49, unit: '8 oz (2 ct)', emoji: '🍔', calories: 230, protein: '20g', fat: '14g' },
    { name: 'Air-Chilled Whole Chicken', brand: 'Prairie Crest', price: 11.99, unit: '4 lb avg', emoji: '🍗', organic: true, calories: 190, protein: '26g' },
    { name: 'Prosciutto di Parma', brand: 'DeliCraft', price: 7.49, unit: '3 oz', emoji: '🥓', calories: 70, protein: '8g', fat: '4g' },
  ],
  pantry: [
    { name: 'Cold-Pressed Extra Virgin Olive Oil', brand: 'Terra Verde', price: 11.99, unit: '500 ml', emoji: '🫒', organic: true, featured: true, calories: 120, fat: '14g' },
    { name: 'Bronze-Die Penne Rigate', brand: 'Napoli Pasta', price: 2.79, unit: '16 oz', emoji: '🍝', discount: true, calories: 200, carbs: '42g', protein: '7g' },
    { name: 'San Marzano Crushed Tomatoes', brand: 'Napoli Pasta', price: 3.49, unit: '28 oz can', emoji: '🍅', calories: 45, carbs: '9g' },
    { name: 'Aged Jasmine White Rice', brand: 'Golden Harvest', price: 4.99, unit: '2 lb bag', emoji: '🍚', calories: 160, carbs: '36g' },
    { name: 'Organic Tri-Color Quinoa', brand: 'Andes Pure', price: 5.49, unit: '16 oz', emoji: '🌾', organic: true, discount: true, calories: 170, protein: '6g', carbs: '30g' },
    { name: 'Creamy Marinara Pasta Sauce', brand: 'Napoli Pasta', price: 4.49, unit: '24 oz jar', emoji: '🥫', featured: true, calories: 80, carbs: '9g' },
    { name: 'Organic Black Beans', brand: 'PantryGold', price: 1.79, unit: '15 oz can', emoji: '🫘', organic: true, calories: 110, protein: '7g', carbs: '20g' },
    { name: 'Raw Wildflower Honey', brand: 'MeadowHive', price: 7.49, unit: '12 oz jar', emoji: '🍯', discount: true, calories: 60, carbs: '17g' },
    { name: 'Tamari Gluten-Free Soy Sauce', brand: 'Kyoto Kitchen', price: 4.29, unit: '10 fl oz', emoji: '🥢', organic: true, calories: 15, protein: '2g' },
    { name: 'Aged Balsamic Vinegar', brand: 'Terra Verde', price: 6.99, unit: '250 ml', emoji: '🍾', calories: 20, carbs: '4g' },
    { name: 'Toasted Sesame Oil', brand: 'Kyoto Kitchen', price: 4.99, unit: '5 fl oz', emoji: '🫒', calories: 120, fat: '14g' },
    { name: 'Organic Chickpeas', brand: 'PantryGold', price: 1.79, unit: '15 oz can', emoji: '🫘', organic: true, calories: 120, protein: '6g' },
    { name: 'Free-Range Chicken Broth', brand: 'HearthStock', price: 3.29, unit: '32 fl oz', emoji: '🍲', calories: 15, protein: '2g' },
    { name: 'Unbleached All-Purpose Flour', brand: 'Millers Choice', price: 3.99, unit: '5 lb bag', emoji: '🌾', calories: 110, carbs: '23g' },
    { name: 'Organic Coconut Milk', brand: 'TropiPantry', price: 2.69, unit: '13.5 fl oz', emoji: '🥥', organic: true, discount: true, calories: 140, fat: '14g' },
    { name: 'Stone-Ground Dijon Mustard', brand: 'Bistro Pantry', price: 3.49, unit: '8 oz jar', emoji: '🫙', calories: 10 },
    { name: 'Flaky Sea Salt Crystals', brand: 'Coastline', price: 4.49, unit: '8.8 oz', emoji: '🧂', calories: 0 },
    { name: 'Tellicherry Black Peppercorns', brand: 'SpiceRoute', price: 4.79, unit: '3.5 oz', emoji: '🌶️', calories: 5 },
    { name: 'Red Lentils', brand: 'Andes Pure', price: 3.29, unit: '16 oz bag', emoji: '🫘', organic: true, calories: 170, protein: '12g' },
    { name: 'Basmati Aged Rice', brand: 'Golden Harvest', price: 5.49, unit: '2 lb bag', emoji: '🍚', discount: true, calories: 160, carbs: '35g' },
  ],
  beverages: [
    { name: 'Cold-Pressed Valencia Orange Juice', brand: 'PurePress', price: 5.49, unit: '52 fl oz', emoji: '🍊', featured: true, discount: true, calories: 110, carbs: '26g' },
    { name: 'Sparkling Lime Mineral Water', brand: 'Alpine Fizz', price: 6.49, unit: '8 x 12 fl oz', emoji: '🫧', calories: 0 },
    { name: 'Single-Origin Cold Brew Coffee', brand: 'RoastHouse', price: 4.99, unit: '32 fl oz', emoji: '☕', featured: true, calories: 5 },
    { name: 'Ginger Turmeric Kombucha', brand: 'BioBrew', price: 3.79, unit: '16 fl oz', emoji: '🍵', organic: true, discount: true, calories: 50, carbs: '12g' },
    { name: 'Pure Coconut Water', brand: 'TropiFresh', price: 3.29, unit: '16.9 fl oz', emoji: '🥥', calories: 45, carbs: '11g' },
    { name: 'Matcha Green Tea Latte', brand: 'ZenLeaf', price: 3.99, unit: '11 fl oz', emoji: '🍵', organic: true, calories: 80, carbs: '14g' },
    { name: 'Organic Honeycrisp Apple Cider', brand: 'Orchard Valley', price: 4.99, unit: '64 fl oz', emoji: '🍎', organic: true, calories: 120, carbs: '29g' },
    { name: 'Unsweetened Iced Black Tea', brand: 'LeafCraft', price: 3.49, unit: '48 fl oz', emoji: '🧋', calories: 0 },
    { name: 'Tart Cherry Recovery Juice', brand: 'PurePress', price: 6.29, unit: '32 fl oz', emoji: '🍒', discount: true, calories: 130, carbs: '32g' },
    { name: 'Grapefruit Sparkling Water', brand: 'Alpine Fizz', price: 6.49, unit: '8 x 12 fl oz', emoji: '🫧', calories: 0 },
    { name: 'Whole Bean Espresso Roast', brand: 'RoastHouse', price: 11.99, unit: '12 oz bag', emoji: '☕', organic: true, featured: true, calories: 0 },
    { name: 'Chamomile Mint Herbal Tea', brand: 'ZenLeaf', price: 4.29, unit: '20 tea bags', emoji: '🫖', organic: true, calories: 0 },
    { name: 'Strawberry Lemonade', brand: 'PurePress', price: 3.99, unit: '52 fl oz', emoji: '🍓', calories: 100, carbs: '25g' },
    { name: 'Prebiotic Cola Soda', brand: 'FizzWell', price: 2.49, unit: '12 fl oz', emoji: '🥤', discount: true, calories: 35, carbs: '9g' },
    { name: 'Green Detox Cold-Pressed Juice', brand: 'PurePress', price: 4.99, unit: '12 fl oz', emoji: '🥬', organic: true, calories: 70, carbs: '16g' },
    { name: 'Electrolyte Hydration Drink', brand: 'HydroPlus', price: 2.29, unit: '16.9 fl oz', emoji: '💧', calories: 25, carbs: '6g' },
    { name: 'Earl Grey Loose Leaf Tea', brand: 'LeafCraft', price: 6.49, unit: '4 oz tin', emoji: '🫖', outOfStock: true, calories: 0 },
    { name: 'Almond Vanilla Protein Shake', brand: 'NutriBlend', price: 3.49, unit: '11 fl oz', emoji: '🥛', calories: 160, protein: '20g' },
    { name: 'Pomegranate Antioxidant Juice', brand: 'PurePress', price: 5.99, unit: '16 fl oz', emoji: '🧃', calories: 150, carbs: '36g' },
    { name: 'Ginger Beer Craft Soda', brand: 'FizzWell', price: 5.49, unit: '4 pack', emoji: '🍺', calories: 120, carbs: '30g' },
  ],
  snacks: [
    { name: 'Sea Salt Kettle Potato Chips', brand: 'CrispCo', price: 3.79, unit: '8 oz bag', emoji: '🥔', discount: true, featured: true, calories: 150, fat: '9g', carbs: '15g' },
    { name: 'Roasted Salted Almonds', brand: 'NutHarvest', price: 7.49, unit: '12 oz bag', emoji: '🌰', featured: true, calories: 170, protein: '6g', fat: '15g' },
    { name: '72% Cacao Dark Chocolate Bar', brand: 'CacaoCraft', price: 3.99, unit: '3.5 oz', emoji: '🍫', organic: true, discount: true, calories: 170, fat: '12g' },
    { name: 'Classic Roasted Garlic Hummus', brand: 'MedDip', price: 3.99, unit: '10 oz tub', emoji: '🥣', calories: 70, fat: '5g', protein: '2g' },
    { name: 'White Cheddar Popcorn', brand: 'PopLight', price: 3.49, unit: '5 oz bag', emoji: '🍿', calories: 140, carbs: '15g' },
    { name: 'Organic Blue Corn Tortilla Chips', brand: 'Sonora Crunch', price: 4.29, unit: '9 oz bag', emoji: '🌮', organic: true, calories: 140, carbs: '18g' },
    { name: 'Mountain Trail Mix', brand: 'NutHarvest', price: 6.49, unit: '14 oz bag', emoji: '🥜', discount: true, calories: 160, protein: '5g', fat: '10g' },
    { name: 'Sourdough Pretzel Twists', brand: 'CrispCo', price: 3.49, unit: '10 oz bag', emoji: '🥨', calories: 110, carbs: '23g' },
    { name: 'Roasted Seaweed Snacks', brand: 'Kyoto Kitchen', price: 2.99, unit: '3 pack', emoji: '🍙', organic: true, calories: 30, fat: '2g' },
    { name: 'Pistachio Kernels Roasted', brand: 'NutHarvest', price: 8.99, unit: '8 oz', emoji: '🥜', calories: 160, protein: '6g' },
    { name: 'Peanut Butter Pretzel Bites', brand: 'CrispCo', price: 4.99, unit: '12 oz tub', emoji: '🥨', featured: true, calories: 140, protein: '4g' },
    { name: 'Freeze-Dried Strawberry Crisps', brand: 'BerryPatch', price: 3.99, unit: '1.2 oz', emoji: '🍓', organic: true, calories: 45, carbs: '10g' },
    { name: 'Guacamole Chunky Avocado Dip', brand: 'MedDip', price: 4.79, unit: '8 oz tub', emoji: '🥑', calories: 50, fat: '4.5g' },
    { name: 'Rosemary Olive Oil Crackers', brand: 'Artisan Crisp', price: 4.29, unit: '6 oz box', emoji: '🍘', discount: true, calories: 130, carbs: '19g' },
    { name: 'Cashew Dark Chocolate Clusters', brand: 'CacaoCraft', price: 5.99, unit: '6 oz pouch', emoji: '🍫', calories: 160, fat: '11g' },
    { name: 'Spiced Roasted Chickpeas', brand: 'PantryGold', price: 3.49, unit: '5 oz', emoji: '🫘', calories: 120, protein: '6g' },
    { name: 'Grass-Fed Beef Jerky', brand: 'RanchReserve', price: 6.99, unit: '2.85 oz', emoji: '🥩', calories: 80, protein: '12g' },
    { name: 'Honey Mustard Pretzel Pieces', brand: 'CrispCo', price: 3.79, unit: '10 oz', emoji: '🥨', calories: 140, carbs: '19g' },
    { name: 'Medjool Dates Pitted', brand: 'DesertSun', price: 5.99, unit: '12 oz tub', emoji: '🌴', organic: true, calories: 120, carbs: '31g' },
    { name: 'Truffle Sea Salt Potato Chips', brand: 'CrispCo', price: 4.49, unit: '5 oz', emoji: '🥔', discount: true, calories: 150, fat: '9g' },
  ],
  frozen: [
    { name: 'Organic Triple Berry Blend', brand: 'FrostHarvest', price: 4.99, unit: '16 oz bag', emoji: '🫐', organic: true, featured: true, calories: 70, carbs: '17g' },
    { name: 'Margherita Wood-Fired Pizza', brand: 'Napoli Frozen', price: 7.49, unit: '14 oz', emoji: '🍕', discount: true, featured: true, calories: 270, protein: '12g' },
    { name: 'Vegetable Gyoza Dumplings', brand: 'Kyoto Kitchen', price: 5.49, unit: '16 oz bag', emoji: '🥟', calories: 190, carbs: '30g' },
    { name: 'Madagascar Vanilla Bean Gelato', brand: 'Dolce Freddo', price: 5.99, unit: '16 fl oz', emoji: '🍨', discount: true, calories: 220, fat: '11g' },
    { name: 'Shelled Organic Edamame', brand: 'FrostHarvest', price: 3.29, unit: '12 oz bag', emoji: '🫛', organic: true, calories: 120, protein: '11g' },
    { name: 'Sweet Potato Crinkle Fries', brand: 'CrispFreeze', price: 4.29, unit: '20 oz bag', emoji: '🍟', calories: 150, carbs: '24g' },
    { name: 'Wild Mango Chunks', brand: 'FrostHarvest', price: 3.99, unit: '16 oz bag', emoji: '🥭', organic: true, calories: 90, carbs: '22g' },
    { name: 'Spinach & Ricotta Ravioli', brand: 'Napoli Frozen', price: 5.79, unit: '16 oz', emoji: '🥟', calories: 250, protein: '11g' },
    { name: 'Dark Chocolate Raspberry Bars', brand: 'Dolce Freddo', price: 5.49, unit: '4 pack', emoji: '🍦', discount: true, calories: 160, fat: '9g' },
    { name: 'Organic Petite Green Peas', brand: 'FrostHarvest', price: 2.79, unit: '16 oz bag', emoji: '🫛', organic: true, calories: 70, protein: '5g' },
    { name: 'Homestyle Buttermilk Waffles', brand: 'MorningFrost', price: 3.99, unit: '10 count', emoji: '🧇', calories: 180, carbs: '27g' },
    { name: 'Chicken Tikka Masala Bowl', brand: 'SpiceRoute', price: 5.29, unit: '10 oz bowl', emoji: '🍛', calories: 360, protein: '20g' },
    { name: 'Acai Smoothie Packs', brand: 'TropiFresh', price: 6.49, unit: '4 x 3.5 oz', emoji: '🫐', organic: true, calories: 70, fat: '5g' },
    { name: 'Cauliflower Crust Pepperoni Pizza', brand: 'Napoli Frozen', price: 7.99, unit: '12 oz', emoji: '🍕', calories: 250, protein: '14g' },
    { name: 'Crispy Fish Fillets', brand: 'OceanCatch', price: 7.49, unit: '14 oz box', emoji: '🐟', discount: true, calories: 210, protein: '15g' },
    { name: 'Organic Riced Cauliflower', brand: 'FrostHarvest', price: 3.29, unit: '12 oz bag', emoji: '🥦', organic: true, calories: 25, carbs: '4g' },
    { name: 'Salted Caramel Ice Cream', brand: 'Dolce Freddo', price: 5.99, unit: '16 fl oz', emoji: '🍨', calories: 240, fat: '13g' },
    { name: 'Turkey Breakfast Sausage Patties', brand: 'MorningFrost', price: 4.99, unit: '8 count', emoji: '🍳', calories: 130, protein: '14g' },
    { name: 'Tempura Shrimp Appetizer', brand: 'Kyoto Kitchen', price: 7.99, unit: '10 oz', emoji: '🍤', outOfStock: true, calories: 220, protein: '9g' },
    { name: 'Artisan Mushroom Flatbread', brand: 'Napoli Frozen', price: 6.99, unit: '11 oz', emoji: '🫓', calories: 240, protein: '10g' },
  ],
  breakfast: [
    { name: 'Organic Old-Fashioned Rolled Oats', brand: 'Harvest Mill', price: 4.49, unit: '32 oz canister', emoji: '🥣', organic: true, featured: true, calories: 150, carbs: '27g', protein: '5g' },
    { name: 'Honey Almond Crunchy Granola', brand: 'SunTrail', price: 4.99, unit: '12 oz pouch', emoji: '🥣', discount: true, featured: true, calories: 210, carbs: '28g' },
    { name: 'Grade A Pure Maple Syrup', brand: 'Vermont Craft', price: 8.99, unit: '12 fl oz', emoji: '🍁', organic: true, featured: true, calories: 110, carbs: '27g' },
    { name: 'Creamy Roasted Peanut Butter', brand: 'NutHarvest', price: 4.29, unit: '16 oz jar', emoji: '🥜', calories: 190, protein: '8g', fat: '16g' },
    { name: 'Protein Pancake & Waffle Mix', brand: 'MorningFuel', price: 5.49, unit: '18 oz box', emoji: '🥞', discount: true, calories: 190, protein: '14g' },
    { name: 'Organic Chia Seeds', brand: 'Andes Pure', price: 5.99, unit: '12 oz pouch', emoji: '🌱', organic: true, calories: 140, fat: '9g', protein: '5g' },
    { name: 'Smooth Almond Butter', brand: 'NutHarvest', price: 7.99, unit: '12 oz jar', emoji: '🌰', organic: true, calories: 190, protein: '7g', fat: '17g' },
    { name: 'Cinnamon Oat Squares Cereal', brand: 'SunTrail', price: 4.49, unit: '14 oz box', emoji: '🥣', calories: 160, carbs: '33g' },
    { name: 'Steel-Cut Irish Oatmeal', brand: 'Harvest Mill', price: 4.79, unit: '24 oz tin', emoji: '🥣', calories: 150, carbs: '27g' },
    { name: 'Strawberry Chia Fruit Spread', brand: 'Orchard Valley', price: 4.49, unit: '10 oz jar', emoji: '🍓', discount: true, calories: 40, carbs: '10g' },
    { name: 'Dark Chocolate Peanut Granola', brand: 'SunTrail', price: 5.29, unit: '11 oz pouch', emoji: '🍫', calories: 220, protein: '6g' },
    { name: 'Blueberry Breakfast Biscuits', brand: 'MorningFuel', price: 4.29, unit: '5 packs', emoji: '🍪', calories: 220, carbs: '34g' },
    { name: 'Organic Golden Flaxseed Meal', brand: 'Andes Pure', price: 4.69, unit: '16 oz', emoji: '🌾', organic: true, calories: 70, fat: '5g' },
    { name: 'Honey Nut O-Shaped Cereal', brand: 'SunTrail', price: 4.29, unit: '12 oz box', emoji: '🥣', discount: true, calories: 140, carbs: '30g' },
    { name: 'Cold-Pressed Sunflower Butter', brand: 'NutHarvest', price: 5.99, unit: '16 oz jar', emoji: '🌻', calories: 200, protein: '7g' },
    { name: 'Maple Brown Sugar Instant Oats', brand: 'Harvest Mill', price: 3.99, unit: '8 packets', emoji: '🥣', calories: 160, carbs: '32g' },
    { name: 'Hazelnut Cocoa Spread', brand: 'CacaoCraft', price: 5.49, unit: '13 oz jar', emoji: '🍫', calories: 200, carbs: '21g' },
    { name: 'Ancient Grain Flakes Cereal', brand: 'Harvest Mill', price: 4.79, unit: '11 oz box', emoji: '🌾', organic: true, calories: 130, carbs: '28g' },
    { name: 'Vanilla Almond Milk Creamer', brand: 'NutriBlend', price: 3.99, unit: '32 fl oz', emoji: '☕', calories: 30, carbs: '4g' },
    { name: 'Gluten-Free Buckwheat Pancake Mix', brand: 'PureGrain', price: 5.29, unit: '16 oz', emoji: '🥞', calories: 170, carbs: '32g' },
  ],
  household: [
    { name: 'Plant-Based Liquid Dish Soap', brand: 'EcoClean', price: 3.99, unit: '22 fl oz', emoji: '🫧', featured: true, discount: true },
    { name: 'Bamboo 3-Ply Toilet Paper', brand: 'GreenHome', price: 11.99, unit: '12 mega rolls', emoji: '🧻', featured: true },
    { name: 'Lavender Laundry Detergent', brand: 'EcoClean', price: 10.99, unit: '50 fl oz', emoji: '🧺', discount: true },
    { name: 'Recycled Paper Towels', brand: 'GreenHome', price: 8.99, unit: '6 big rolls', emoji: '🧻' },
    { name: 'Lemon Verbena Surface Spray', brand: 'EcoClean', price: 4.49, unit: '28 fl oz', emoji: '🍋' },
    { name: 'Compostable Tall Kitchen Bags', brand: 'GreenHome', price: 7.49, unit: '30 count', emoji: '🗑️', discount: true },
    { name: 'Eucalyptus Hand Soap Refill', brand: 'PureBotanical', price: 6.49, unit: '32 fl oz', emoji: '🧴' },
    { name: 'Heavy-Duty Aluminum Foil', brand: 'KitchenPro', price: 4.99, unit: '75 sq ft', emoji: '✨' },
    { name: 'Unbleached Parchment Paper', brand: 'KitchenPro', price: 4.29, unit: '70 sq ft', emoji: '📜' },
    { name: 'Walnut Scrub Sponges', brand: 'EcoClean', price: 4.49, unit: '4 pack', emoji: '🧽' },
    { name: 'Dishwasher Detergent Pods', brand: 'EcoClean', price: 9.99, unit: '32 pods', emoji: '🫧', featured: true },
    { name: 'Facial Tissue Soft Cubes', brand: 'GreenHome', price: 5.49, unit: '4 boxes', emoji: '🤧' },
    { name: 'Citrus Glass Cleaner', brand: 'EcoClean', price: 4.29, unit: '26 fl oz', emoji: '🪟', discount: true },
    { name: 'Reusable Silicone Food Bags', brand: 'KitchenPro', price: 9.49, unit: '4 pack', emoji: '🛍️' },
    { name: 'Beeswax Food Wraps', brand: 'GreenHome', price: 8.49, unit: '3 assorted', emoji: '🐝', outOfStock: true },
    { name: 'Wool Dryer Balls', brand: 'PureBotanical', price: 7.99, unit: '6 pack', emoji: '🧶' },
    { name: 'Oatmeal Sensitive Body Wash', brand: 'PureBotanical', price: 6.99, unit: '18 fl oz', emoji: '🧴', discount: true },
    { name: 'Mint Fluoride-Free Toothpaste', brand: 'PureBotanical', price: 4.99, unit: '4.7 oz', emoji: '🪥' },
    { name: 'Cedarwood Soy Candle', brand: 'HomeGlow', price: 9.99, unit: '8 oz jar', emoji: '🕯️' },
    { name: 'Microfiber Cleaning Cloths', brand: 'KitchenPro', price: 6.49, unit: '6 pack', emoji: '🧽' },
  ],
};

function buildNutrition(seed: ProductSeed): NutritionInfo | undefined {
  if (seed.calories === undefined) {
    return undefined;
  }
  return {
    servingSize: seed.unit.includes('oz') ? '1 serving' : seed.unit,
    calories: seed.calories,
    protein: seed.protein ?? '1g',
    carbs: seed.carbs ?? '3g',
    fat: seed.fat ?? '0.5g',
  };
}

function buildProducts(): readonly Product[] {
  const products: Product[] = [];
  let index = 1;

  for (const [categoryId, seeds] of Object.entries(CATEGORY_SEEDS) as [
    CategoryId,
    readonly ProductSeed[],
  ][]) {
    const category = CATEGORY_MAP[categoryId];

    seeds.forEach((seed, seedOffset) => {
      const paddedNumber = String(index).padStart(3, '0');
      const discountRate = seed.discount ? 0.18 : 0;
      const originalPrice =
        discountRate > 0 ? roundCurrency(seed.price / (1 - discountRate)) : undefined;
      const rating = roundCurrency(4.1 + ((index * 7 + seedOffset) % 9) * 0.1);
      const reviewCount = 24 + ((index * 19 + seedOffset * 13) % 340);
      const inStock = !seed.outOfStock;
      const stockCount = inStock ? 12 + ((index * 11) % 45) : 0;

      const tags: string[] = [category.shortName];
      if (seed.organic) {
        tags.push('Organic');
      }
      if (seed.discount) {
        tags.push('Deal');
      }
      if (seed.featured) {
        tags.push('Popular');
      }

      products.push({
        id: `prod-${paddedNumber}`,
        sku: `QM-${categoryId.slice(0, 3).toUpperCase()}-${paddedNumber}`,
        name: seed.name,
        brand: seed.brand,
        categoryId,
        price: seed.price,
        originalPrice,
        unit: seed.unit,
        rating: Math.min(5.0, rating),
        reviewCount,
        inStock,
        stockCount,
        isFeatured: Boolean(seed.featured),
        isOrganic: Boolean(seed.organic),
        emoji: seed.emoji,
        tintColor: category.tintColor,
        tags,
        description: `${seed.name} by ${seed.brand} (${seed.unit}). Carefully sourced for QuickMart's ${category.name.toLowerCase()} selection with peak freshness and quality guaranteed.`,
        nutrition: buildNutrition(seed),
      });

      index += 1;
    });
  }

  return products;
}

export const PRODUCTS: readonly Product[] = buildProducts();
