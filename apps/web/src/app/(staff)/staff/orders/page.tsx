import { OrderBoard } from "@/components/staff/OrderBoard";
import { PageHeader } from "@/components/site/PageHeader";

export default function StaffOrdersPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Staff workspace"
        title="Live order board"
        description="Incoming pickup orders appear here in real time. Staff can accept, prepare, mark ready, and complete orders."
      />
      <OrderBoard />
    </main>
  );
}
