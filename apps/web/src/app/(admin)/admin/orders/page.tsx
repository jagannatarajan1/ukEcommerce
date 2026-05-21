import { ManagementPlaceholder } from "@/components/admin/ManagementPlaceholder";
import { PageHeader } from "@/components/site/PageHeader";

export default function AdminOrdersPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Orders"
        title="Order history"
        description="Review all pickup orders by date, status, payment state, customer phone number, and shop branch."
      />
      <ManagementPlaceholder
        title="Order search and filters coming next"
        description="This page will include the complete order list, status filters, payment status controls, and detailed order records."
        primaryAction="Refresh orders"
      />
    </main>
  );
}
