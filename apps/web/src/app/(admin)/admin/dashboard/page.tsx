import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { PageHeader } from "@/components/site/PageHeader";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Owner workspace"
        title="Admin dashboard"
        description="Track pickup order activity, revenue, catalog availability, and operational shortcuts from one place."
      />
      <AdminDashboard />
    </main>
  );
}
