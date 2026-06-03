import { prisma } from "@repo/db";
import { PageHeader } from "@/components/site/PageHeader";
import { formatMoney } from "@/lib/menu/starter-menu";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const shopId = process.env.DEFAULT_SHOP_ID ?? "pizza-guys-main";
  const orders = await prisma.order.findMany({
    where: { shopId },
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { items: true },
  });

  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Orders"
        title="Order history"
        description="Review delivery and collection orders by date, status, payment state, customer phone number, and fulfilment type."
      />
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Items</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No orders yet.</td>
                </tr>
              ) : orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 font-medium">#{order.orderNumber}</td>
                  <td className="px-4 py-3">
                    <div>{order.customerName}</div>
                    <div className="text-muted-foreground">{order.customerPhone}</div>
                  </td>
                  <td className="px-4 py-3 capitalize">{order.orderType}</td>
                  <td className="px-4 py-3">{order.status.replaceAll("_", " ")}</td>
                  <td className="px-4 py-3">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                  <td className="px-4 py-3 text-right font-medium">{formatMoney(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
