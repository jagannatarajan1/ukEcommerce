import { prisma } from "@repo/db";
import { starterMenuItems, type StarterMenuItem } from "./starter-menu";

export interface MenuCategoryView {
  name: string;
  items: StarterMenuItem[];
}

export async function getMenuCategories(): Promise<MenuCategoryView[]> {
  try {
    const shopId = process.env.DEFAULT_SHOP_ID;
    const shop = shopId
      ? await prisma.shop.findUnique({ where: { id: shopId } })
      : await prisma.shop.findFirst({ where: { isActive: true } });

    if (!shop) return groupStarterItems(starterMenuItems);

    const categories = await prisma.category.findMany({
      where: { shopId: shop.id, isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        products: {
          where: { isAvailable: true, isOutOfStock: false },
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    const mapped = categories
      .map((category) => ({
        name: category.name,
        items: category.products.map((product) => ({
          id: product.id,
          category: category.name,
          name: product.name,
          description: product.description ?? undefined,
          price: product.basePrice,
          badge: product.isRecommended ? "Recommended" : undefined,
        })),
      }))
      .filter((category) => category.items.length > 0);

    return mapped.length > 0 ? mapped : groupStarterItems(starterMenuItems);
  } catch {
    return groupStarterItems(starterMenuItems);
  }
}

function groupStarterItems(items: StarterMenuItem[]) {
  const groups = new Map<string, StarterMenuItem[]>();

  for (const item of items) {
    groups.set(item.category, [...(groups.get(item.category) ?? []), item]);
  }

  return Array.from(groups.entries()).map(([name, groupedItems]) => ({
    name,
    items: groupedItems,
  }));
}
