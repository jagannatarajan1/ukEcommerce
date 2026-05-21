import { ManagementPlaceholder } from "@/components/admin/ManagementPlaceholder";
import { PageHeader } from "@/components/site/PageHeader";

export default function AdminCatalogPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Catalog"
        title="Manage menu items"
        description="Create pizzas, sides, drinks, combos, customization groups, prices, recommendations, and stock status."
      />
      <ManagementPlaceholder
        title="Catalog tools coming next"
        description="The next build step is a real product table and form for add/edit/remove, out-of-stock toggles, image uploads, and customization groups."
        primaryAction="Add menu item"
      />
    </main>
  );
}
