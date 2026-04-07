export interface FoodItem {
  id: string;
  name: string;
  description: string;
  image: string;
  moods: string[];
  budgets: string[];
  types: string[];
  allergens: string[];
  typicalPrice: string;
  funFact: string;
}

export const ALLERGENS = [
  { id: 'peanuts', label: '🥜 Peanuts' },
  { id: 'seafood', label: '🦐 Seafood' },
  { id: 'dairy', label: '🥛 Dairy' },
  { id: 'egg', label: '🥚 Egg' },
  { id: 'gluten', label: '🌾 Gluten' },
];

export const MOODS = [
  { id: 'happy', label: '🥰 Happy', color: 'bg-pink-100 text-pink-600' },
  { id: 'sad', label: '🥹 Sad', color: 'bg-blue-100 text-blue-600' },
  { id: 'lazy', label: '😴 Lazy', color: 'bg-purple-100 text-purple-600' },
  { id: 'stressed', label: '😵‍💫 Stressed', color: 'bg-orange-100 text-orange-600' },
];

export const BUDGETS = [
  { id: 'low', label: 'RM5-10', color: 'bg-green-100 text-green-600' },
  { id: 'mid', label: 'RM10-20', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'high', label: 'RM20++', color: 'bg-red-100 text-red-600' },
];

export const FOOD_TYPES = [
  { id: 'western', label: 'Western Food', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'chinese', label: 'Chinese Food', color: 'bg-red-100 text-red-600' },
  { id: 'korean', label: 'Korean Food', color: 'bg-pink-100 text-pink-600' },
  { id: 'dessert', label: 'Dessert', color: 'bg-rose-100 text-rose-600' },
  { id: 'local', label: 'Local Delights', color: 'bg-amber-100 text-amber-600' },
  { id: 'vegetarian', label: 'Vegetarian', color: 'bg-emerald-100 text-emerald-600' },
  { id: 'halal', label: 'Halal Friendly', color: 'bg-cyan-100 text-cyan-600' },
];

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'nasi-lemak',
    name: 'Nasi Lemak',
    description: 'The national pride! Fragrant coconut rice with spicy sambal, crispy anchovies, and a perfectly fried egg.',
    image: 'https://images.unsplash.com/photo-1626606603377-196a3d339b6b?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy', 'lazy'],
    budgets: ['low', 'mid'],
    types: ['local', 'halal'],
    allergens: ['egg', 'seafood'],
    typicalPrice: 'RM5 - RM12',
    funFact: 'Traditionally wrapped in banana leaves to enhance the aroma!',
  },
  {
    id: 'chicken-chop',
    name: 'Chicken Chop',
    description: 'Sizzling grilled or fried chicken served with black pepper sauce and crispy fries.',
    image: 'https://images.unsplash.com/photo-1632778149975-420e0e75ee08?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy', 'stressed'],
    budgets: ['mid', 'high'],
    types: ['western', 'halal'],
    allergens: ['gluten', 'dairy'],
    typicalPrice: 'RM15 - RM25',
    funFact: 'A Malaysian-Western fusion classic born in the colonial era.',
  },
  {
    id: 'wanton-mee',
    name: 'Wanton Mee',
    description: 'Springy noodles tossed in savory sauce with succulent dumplings and BBQ pork.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1000&auto=format&fit=crop',
    moods: ['lazy', 'sad'],
    budgets: ['low', 'mid'],
    types: ['chinese'],
    allergens: ['gluten', 'egg', 'seafood'],
    typicalPrice: 'RM7 - RM15',
    funFact: 'The name "Wanton" literally means "swallowing a cloud" in Cantonese!',
  },
  {
    id: 'bibimbap',
    name: 'Bibimbap',
    description: 'A colorful bowl of rice, mixed vegetables, meat, and a spicy gochujang kick.',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy', 'stressed'],
    budgets: ['mid', 'high'],
    types: ['korean', 'halal'],
    allergens: ['egg', 'gluten'],
    typicalPrice: 'RM18 - RM30',
    funFact: 'It was originally a royal dish served to Korean kings!',
  },
  {
    id: 'waffles',
    name: 'Waffles with Ice Cream',
    description: 'Warm, crispy waffles topped with a cold scoop of vanilla and chocolate drizzle.',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=1000&auto=format&fit=crop',
    moods: ['sad', 'happy'],
    budgets: ['mid'],
    types: ['dessert', 'vegetarian'],
    allergens: ['dairy', 'gluten', 'egg'],
    typicalPrice: 'RM12 - RM20',
    funFact: 'The word "waffle" comes from the Dutch word for "honeycomb".',
  },
  {
    id: 'dim-sum',
    name: 'Dim Sum',
    description: 'Bite-sized baskets of joy! Siew mai, har gao, and fluffy buns.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy'],
    budgets: ['mid', 'high'],
    types: ['chinese'],
    allergens: ['seafood', 'gluten', 'egg'],
    typicalPrice: 'RM20 - RM50',
    funFact: 'Dim Sum means "touch the heart" in Cantonese.',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Marinated cubes of cottage cheese grilled with bell peppers and onions.',
    image: 'https://images.unsplash.com/photo-1567184109171-969977ec146d?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy', 'stressed'],
    budgets: ['mid', 'high'],
    types: ['vegetarian', 'halal'],
    allergens: ['dairy'],
    typicalPrice: 'RM18 - RM28',
    funFact: 'A popular North Indian appetizer that is naturally vegetarian!',
  },
  {
    id: 'falafel-wrap',
    name: 'Falafel Wrap',
    description: 'Crispy chickpea balls wrapped in pita bread with fresh salad and tahini sauce.',
    image: 'https://images.unsplash.com/photo-1547050605-2f268cd5e399?q=80&w=1000&auto=format&fit=crop',
    moods: ['happy', 'lazy'],
    budgets: ['mid'],
    types: ['vegetarian', 'halal', 'western'],
    allergens: ['gluten'],
    typicalPrice: 'RM12 - RM18',
    funFact: 'Falafel is a staple street food in the Middle East and is completely vegan!',
  }
];
