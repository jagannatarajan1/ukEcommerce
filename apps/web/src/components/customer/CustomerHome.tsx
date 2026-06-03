import { OrderingPageClient } from "./OrderingPageClient";
import { getMenuCategories } from "@/lib/menu/get-menu";

export async function CustomerHome() {
  const categories = await getMenuCategories();

  return <OrderingPageClient categories={categories} />;
}
