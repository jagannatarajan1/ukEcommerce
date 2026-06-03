export interface StarterMenuItem {
  id: string;
  category: string;
  name: string;
  description?: string;
  price: number;
  badge?: string;
}

export const starterMenuItems: StarterMenuItem[] = [
  {
    id: "margherita",
    category: "Pizza",
    name: "Margherita",
    description: "Tomato and cheese.",
    price: 1099,
    badge: "Classic",
  },
  {
    id: "pepperoni-feast",
    category: "Pizza",
    name: "Pepperoni Feast",
    description: "Cheese, tomato, pepperoni, jalapeños.",
    price: 1099,
    badge: "Popular",
  },
  {
    id: "texas-bbq",
    category: "Pizza",
    name: "Texas BBQ",
    description: "BBQ sauce, chicken, bacon, red onion, mixed peppers.",
    price: 1099,
    badge: "Recommended",
  },
  {
    id: "cheeseburger",
    category: "Burgers",
    name: "Cheeseburger",
    price: 1169,
  },
  {
    id: "chicken-doner-wrap",
    category: "Wraps",
    name: "Chicken Doner Wrap",
    price: 1039,
  },
  {
    id: "garlic-bread",
    category: "Sides",
    name: "4 Pcs Garlic Bread",
    price: 299,
  },
  {
    id: "french-fries",
    category: "Sides",
    name: "French Fries",
    price: 199,
  },
  {
    id: "hot-wings",
    category: "Sides",
    name: "10 Pcs Hot Chicken Wings",
    price: 699,
  },
  {
    id: "meal-deal-1",
    category: "Deals",
    name: "Meal Deal 1",
    description: "1 medium pizza, garlic bread, fries or onion rings, and a drink can.",
    price: 1599,
    badge: "Deal",
  },
];

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(value / 100);
}
