import { prisma } from "@repo/db";
import { OrderBoard, type BoardOrder } from "@/components/staff/OrderBoard";
import { PageHeader } from "@/components/site/PageHeader";

export const dynamic = "force-dynamic";

export default async function StaffOrdersPage() {
  const shopId = process.env.DEFAULT_SHOP_ID ?? "pizza-guys-main";
  const orders = await prisma.order.findMany({
    where: {
      shopId,
      status: { notIn: ["cancelled"] },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      items: {
        select: { productName: true, quantity: true },
      },
    },
  });

  const boardOrders: BoardOrder[] = orders.map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    orderType: order.orderType,
    status: order.status,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
    deliveryPostcode: order.deliveryPostcode,
    items: order.items,
  }));

  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Staff workspace"
        title="Live order board"
        description="Incoming delivery and collection orders appear here from the database. Staff can accept, cook, dispatch, and complete orders."
      />
      <OrderBoard orders={boardOrders} />
    </main>
  );
}
