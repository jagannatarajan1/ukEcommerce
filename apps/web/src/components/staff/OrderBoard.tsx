"use client";

import { useTransition } from "react";
import { Button } from "@repo/ui";
import { updateOrderStatus } from "@/actions/orders/update-order-status";
import { formatMoney } from "@/lib/menu/starter-menu";

type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready_for_collection"
  | "out_for_delivery"
  | "delivered"
  | "collected"
  | "cancelled";

type OrderType = "delivery" | "collection";

export interface BoardOrder {
  id: string;
  orderNumber: number;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  status: OrderStatus;
  total: number;
  createdAt: string;
  deliveryPostcode?: string | null;
  items: { productName: string; quantity: number }[];
}

const columns: { title: string; statuses: OrderStatus[] }[] = [
  { title: "New", statuses: ["new"] },
  { title: "Accepted", statuses: ["accepted"] },
  { title: "Cooking", statuses: ["preparing"] },
  { title: "Ready / Out", statuses: ["ready_for_collection", "out_for_delivery"] },
  { title: "Done", statuses: ["delivered", "collected"] },
];

export function OrderBoard({ orders }: { orders: BoardOrder[] }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Connected to database · {orders.length} active orders
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {columns.map((column) => {
          const columnOrders = orders.filter((order) => column.statuses.includes(order.status));

          return (
            <section key={column.title} className="min-h-[320px] rounded-lg border border-border bg-card">
              <header className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="font-semibold">{column.title}</h2>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                  {columnOrders.length}
                </span>
              </header>

              <div className="space-y-3 p-3">
                {columnOrders.length === 0 ? (
                  <div className="rounded-md border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                    No orders in this stage.
                  </div>
                ) : (
                  columnOrders.map((order) => <OrderCard key={order.id} order={order} />)
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: BoardOrder }) {
  const [isPending, startTransition] = useTransition();
  const nextStatus = getNextStatus(order);

  function changeStatus(status: OrderStatus) {
    startTransition(async () => {
      await updateOrderStatus({ orderId: order.id, status });
    });
  }

  return (
    <article className="rounded-md border border-border bg-background p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">#{order.orderNumber}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{order.customerName}</p>
        </div>
        <span className="text-sm font-medium">{formatMoney(order.total)}</span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-muted-foreground">Items</dt>
          <dd className="font-medium">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Fulfilment</dt>
          <dd className="font-medium capitalize">
            {order.orderType}{order.deliveryPostcode ? ` · ${order.deliveryPostcode}` : ""}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-muted-foreground">Phone</dt>
          <dd className="font-medium">{order.customerPhone}</dd>
        </div>
      </dl>

      <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
        {order.items.map((item) => (
          <li key={`${order.id}-${item.productName}`}>{item.quantity}× {item.productName}</li>
        ))}
      </ul>

      <div className="mt-4 grid gap-2">
        {nextStatus ? (
          <Button className="w-full" size="sm" disabled={isPending} onClick={() => changeStatus(nextStatus.status)}>
            {isPending ? "Updating..." : nextStatus.label}
          </Button>
        ) : null}
        {order.status !== "cancelled" && order.status !== "delivered" && order.status !== "collected" ? (
          <Button className="w-full" variant="outline" size="sm" disabled={isPending} onClick={() => changeStatus("cancelled")}>
            Cancel
          </Button>
        ) : null}
      </div>
    </article>
  );
}

function getNextStatus(order: BoardOrder): { status: OrderStatus; label: string } | null {
  if (order.status === "new") return { status: "accepted", label: "Accept order" };
  if (order.status === "accepted") return { status: "preparing", label: "Start cooking" };
  if (order.status === "preparing") {
    return order.orderType === "delivery"
      ? { status: "out_for_delivery", label: "Send out for delivery" }
      : { status: "ready_for_collection", label: "Ready for collection" };
  }
  if (order.status === "out_for_delivery") return { status: "delivered", label: "Mark delivered" };
  if (order.status === "ready_for_collection") return { status: "collected", label: "Mark collected" };
  return null;
}
