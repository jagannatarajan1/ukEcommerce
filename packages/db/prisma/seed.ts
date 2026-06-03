import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function findOrCreateCategory(
  shopId: string,
  name: string,
  sortOrder: number
) {
  const existing = await prisma.category.findFirst({ where: { shopId, name } });
  if (existing) return existing;
  return prisma.category.create({ data: { shopId, name, sortOrder } });
}

async function findOrCreateProduct(data: {
  shopId: string;
  categoryId: string;
  name: string;
  description?: string;
  basePrice: number;
  sortOrder: number;
}) {
  const existing = await prisma.product.findFirst({
    where: { shopId: data.shopId, categoryId: data.categoryId, name: data.name },
  });
  if (existing) return existing;
  return prisma.product.create({ data });
}

// ---------------------------------------------------------------------------
// Menu data
// Prices stored in pence (e.g. £10.99 → 1099). 0 = price not confirmed yet.
// ---------------------------------------------------------------------------

const MENU: {
  category: string;
  sortOrder: number;
  items: { name: string; description?: string; basePrice: number }[];
}[] = [
  {
    category: "Pizza",
    sortOrder: 1,
    items: [
      {
        name: "American Hot",
        description:
          "Cheese, tomato, tandoori chicken, onion, mixed peppers, black olives, green peppers, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Cheese Deluxe",
        description: "Choice of your own 4 toppings.",
        basePrice: 1099,
      },
      {
        name: "Chicken Tikka",
        description:
          "Cheese, tomato, chicken tikka, mushroom, red onion, mixed peppers, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Farm House",
        description: "BBQ sauce, chicken, lamb, red onion, mixed peppers.",
        basePrice: 1099,
      },
      {
        name: "Hawaiian",
        description: "Cheese, tomato, ham, pineapple.",
        basePrice: 1099,
      },
      {
        name: "Hot & Spicy",
        description:
          "Cheese, tomato, pepperoni, beef, garlic crunch, red & green pepper, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Margherita",
        description: "Tomato and cheese.",
        basePrice: 1099,
      },
      {
        name: "Meat Feast",
        description:
          "BBQ sauce, ham, spicy beef, lamb, pepperoni, chicken tikka.",
        basePrice: 1099,
      },
      {
        name: "New Yorker",
        description:
          "Cheese, tomato, spicy beef, lamb, pepperoni, chicken tikka, ham.",
        basePrice: 1099,
      },
      {
        name: "Pepperoni Feast",
        description: "Cheese, tomato, pepperoni, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Pepperoni Sizzler",
        description: "Cheese, tomato, pepperoni, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Seafood Special",
        description: "Cheese, tomato, tuna, prawns, anchovies.",
        basePrice: 1099,
      },
      {
        name: "Tandoori Chicken",
        description: "Onions, tandoori chicken, jalapeños, green peppers.",
        basePrice: 1099,
      },
      {
        name: "Texas BBQ",
        description: "BBQ sauce, chicken, bacon, red onion, mixed peppers.",
        basePrice: 1099,
      },
      {
        name: "Tuna Delight",
        description:
          "Cheese, tomato, tuna, red onion, sweetcorn, mixed peppers.",
        basePrice: 1099,
      },
      {
        name: "Veggie Sizzler Hot",
        description:
          "Cheese, tomato, red onion, mushroom, green & red peppers, sweetcorn, black olives, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Veggie Special",
        description:
          "Cheese, tomato, red onion, mushroom, green & red peppers, sweetcorn, tomato slices.",
        basePrice: 1099,
      },
    ],
  },
  {
    category: "Kebab Pizza Specials",
    sortOrder: 2,
    items: [
      {
        name: "Lamb Doner Kebab Pizza",
        description: "Lamb, onion, green pepper, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Chicken Doner Kebab Pizza",
        description: "Chicken, onion, sweetcorn, green pepper, jalapeños.",
        basePrice: 1099,
      },
      {
        name: "Mixed Doner Kebab Pizza",
        description: "Chicken, lamb, onion, green pepper, jalapeños, mushroom.",
        basePrice: 1099,
      },
      {
        name: "BBQ Kebab Pizza",
        description: "Lamb or chicken, BBQ sauce, onion, green peppers, jalapeños.",
        basePrice: 1099,
      },
    ],
  },
  {
    category: "Burgers",
    sortOrder: 3,
    items: [
      { name: "BBQ Smash Burger", basePrice: 1169 },
      { name: "Cheeseburger", basePrice: 1169 },
      { name: "Chicken Fillet Burger", basePrice: 1169 },
      { name: "Classic Smash Burger", basePrice: 1169 },
      { name: "Double Cheeseburger", basePrice: 1169 },
      { name: "Half Pounder Burger", basePrice: 1169 },
      { name: "Quarter Pounder Burger", basePrice: 1169 },
      { name: "Spicy Chicken Fillet Burger", basePrice: 1169 },
      { name: "Veggie Burger", basePrice: 1169 },
    ],
  },
  {
    category: "Kebab",
    sortOrder: 4,
    items: [
      { name: "Chicken Kebab", basePrice: 0 },
      { name: "Lamb Kebab", basePrice: 0 },
    ],
  },
  {
    category: "Wraps",
    sortOrder: 5,
    items: [
      { name: "Chicken Doner Wrap", basePrice: 1039 },
      { name: "Lamb Doner Wrap", basePrice: 1039 },
      { name: "Mixed Doner Wrap", basePrice: 1039 },
    ],
  },
  {
    category: "Sides",
    sortOrder: 6,
    items: [
      { name: "10 Mozzarella Balls", basePrice: 0 },
      { name: "10 Mozzarella Sticks", basePrice: 0 },
      { name: "10 Pcs Chicken Nuggets", basePrice: 449 },
      { name: "10 Pcs Hot Chicken Wings", basePrice: 699 },
      { name: "10 Pcs Onion Rings", basePrice: 299 },
      { name: "3 Pcs Mutton Rolls", basePrice: 0 },
      { name: "3 Pcs Veg Rolls", basePrice: 0 },
      { name: "4 Pcs Garlic Bread", basePrice: 299 },
      { name: "4 Pcs Meat Samosa", basePrice: 0 },
      { name: "5 Pcs Vegetable Samosa", basePrice: 0 },
      { name: "6 Pcs BBQ Chicken Wings", basePrice: 499 },
      { name: "6 Pcs Chicken Dippers", basePrice: 449 },
      { name: "Cheesy Chips", basePrice: 399 },
      { name: "Chicken Popcorn", basePrice: 649 },
      { name: "French Fries", basePrice: 199 },
      { name: "Garlic Bread with Cheese", basePrice: 399 },
      { name: "Regular Potato Wedges", basePrice: 299 },
      { name: "Supreme Salads", basePrice: 0 },
    ],
  },
  {
    category: "Dips",
    sortOrder: 7,
    items: [
      { name: "BBQ Dip", basePrice: 0 },
      { name: "Garlic Mayo", basePrice: 0 },
      { name: "Sour Cream", basePrice: 0 },
      { name: "Spicy Mayo", basePrice: 0 },
    ],
  },
  {
    category: "Drinks",
    sortOrder: 8,
    items: [
      { name: "7 Up Can", basePrice: 0 },
      { name: "7 Up Bottle", basePrice: 0 },
      { name: "Coke Can", basePrice: 0 },
      { name: "Coke Bottle", basePrice: 0 },
      { name: "Diet Coke", basePrice: 0 },
      { name: "Mirinda", basePrice: 0 },
      { name: "Pepsi", basePrice: 0 },
      { name: "Pepsi Max Can", basePrice: 0 },
      { name: "Pepsi Max Bottle", basePrice: 0 },
      { name: "Rubicon Guava", basePrice: 0 },
      { name: "Rubicon Lychee", basePrice: 0 },
      { name: "Rubicon Mango", basePrice: 0 },
      { name: "Rubicon Passion", basePrice: 0 },
      { name: "Tango Orange Can", basePrice: 0 },
      { name: "Tango Orange Bottle", basePrice: 0 },
    ],
  },
  {
    category: "Desserts",
    sortOrder: 9,
    items: [
      { name: "Ben & Jerry's Ice Cream", basePrice: 0 },
      { name: "Carrot Cake", basePrice: 0 },
      { name: "Chocolate Fudge Cake", basePrice: 0 },
      { name: "Haagen-Dazs Ice Cream", basePrice: 0 },
      { name: "Strawberry Cheesecake", basePrice: 0 },
    ],
  },
  {
    category: "Kids Meal",
    sortOrder: 10,
    items: [
      { name: "Cheese Burger Meal", basePrice: 0 },
      { name: "Chicken Fillet Burger Meal", basePrice: 0 },
      { name: "Chicken Nuggets Meal", basePrice: 0 },
      { name: "Chicken Popcorn Meal", basePrice: 0 },
    ],
  },
  {
    category: "Lunch Time Offers",
    sortOrder: 11,
    items: [
      { name: "Any Kebab Meal", basePrice: 1429 },
      { name: "Any Large Pizza Meal", basePrice: 1299 },
      { name: "Any Medium Pizza Meal", basePrice: 1169 },
      { name: "Cheese Burger Meal", basePrice: 779 },
      { name: "Chicken/Lamb Wrap Meal", basePrice: 1299 },
      { name: "Double Cheese Burger Meal", basePrice: 1039 },
    ],
  },
  {
    category: "Pizza Crazy Deals",
    sortOrder: 12,
    items: [
      { name: 'Any 2x 9" Pizza', basePrice: 0 },
      { name: 'Any 2x 12" Pizza', basePrice: 0 },
      { name: 'Any 2x 15" Pizza', basePrice: 0 },
      { name: 'Any 2x 18" Pizza', basePrice: 0 },
    ],
  },
  {
    category: "Pizza Meal Deals",
    sortOrder: 13,
    items: [
      {
        name: "Big Meal Deal",
        description:
          "1 large 12\" pizza, 8 pcs onion rings, and a 1.5L soft drink.",
        basePrice: 2099,
      },
      {
        name: "Ice Cream Lovers",
        description:
          "1 large 12\" pizza, a drink can, and a 500ml ice cream tub.",
        basePrice: 2099,
      },
      {
        name: "Meal Deal 1",
        description:
          "1 medium 9\" pizza, 4 pcs garlic bread, French fries or onion rings, and a 330ml drink can.",
        basePrice: 1599,
      },
      {
        name: "Meal Deal 2",
        description:
          "2 medium 9\" pizzas, garlic bread, French fries or onion rings, and two 330ml drink cans.",
        basePrice: 2199,
      },
      {
        name: "Party Pack",
        description: "Any 3 large 12\" pizzas and a 1.5L soft drink.",
        basePrice: 2799,
      },
      {
        name: "Pizza Combo Family Deal",
        description:
          "Any 2 X-Large 15\" pizzas, garlic bread, French fries or 10 pcs onion rings, and a 1.5L soft drink.",
        basePrice: 2799,
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  // Find or create the shop
  let shop = await prisma.shop.findFirst({ where: { name: "Pizza Guys" } });
  if (!shop) {
    shop = await prisma.shop.create({
      data: {
        id: "pizza-guys-main",
        name: "Pizza Guys",
        currency: "GBP",
        address: "Pizza Guys restaurant address to be confirmed",
        phone: "Phone number to be confirmed",
      },
    });
    console.log(`Created shop: ${shop.name} (${shop.id})`);
  } else {
    console.log(`Using existing shop: ${shop.name} (${shop.id})`);
  }

  let totalCategories = 0;
  let totalProducts = 0;

  for (const group of MENU) {
    const category = await findOrCreateCategory(
      shop.id,
      group.category,
      group.sortOrder
    );
    totalCategories++;

    let itemSortOrder = 0;
    for (const item of group.items) {
      await findOrCreateProduct({
        shopId: shop.id,
        categoryId: category.id,
        name: item.name,
        description: item.description,
        basePrice: item.basePrice,
        sortOrder: itemSortOrder++,
      });
      totalProducts++;
    }

    console.log(
      `  [${group.category}] ${group.items.length} products seeded`
    );
  }

  console.log(
    `\nDone. ${totalCategories} categories, ${totalProducts} products.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
