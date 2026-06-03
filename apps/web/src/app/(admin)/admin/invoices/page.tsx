import { ManagementPlaceholder } from "@/components/admin/ManagementPlaceholder";
import { PageHeader } from "@/components/site/PageHeader";

export default function AdminInvoicesPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Invoices"
        title="Invoice records"
        description="View invoice-style order records for offline-paid delivery and collection purchases. PDF downloads are planned for a later phase."
      />
      <ManagementPlaceholder
        title="Invoice list coming next"
        description="MVP will store invoice records from delivered and collected orders. Downloadable PDFs remain deferred as planned."
        primaryAction="View latest invoices"
      />
    </main>
  );
}
