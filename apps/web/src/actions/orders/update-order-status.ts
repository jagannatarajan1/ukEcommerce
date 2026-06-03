"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@repo/db";
import { z } from "zod";
import { requireRole } from "@/lib/auth/require-role";

const orderStatuses = [
  "new",
  "accepted",
  "preparing",
  "ready_for_collection",
  "out_for_delivery",
  "delivered",
  "collected",
  "cancelled",
] as const;

const updateOrderStatusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(orderStatuses),
});

export async function updateOrderStatus(input: z.infer<typeof updateOrderStatusSchema>) {
  const parsed = updateOrderStatusSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid order status input" } as const;
  }

  const { membership } = await requireRole(["admin", "staff"]);

  const order = await prisma.order.findFirst({
    where: { id: parsed.data.orderId, shopId: membership.shopId },
    select: { id: true, orderType: true, status: true },
  });

  if (!order) {
    return { ok: false, error: "Order not found" } as const;
  }

  if (!isAllowedStatus(order.orderType, parsed.data.status)) {
    return { ok: false, error: "Status is not valid for this order type" } as const;
  }

  await prisma.order.update({
    where: { id: parsed.data.orderId },
    data: { status: parsed.data.status },
  });

  revalidatePath("/staff/orders");
  revalidatePath("/admin/orders");
  revalidatePath(`/order-confirmation/${parsed.data.orderId}`);

  return { ok: true } as const;
}

function isAllowedStatus(orderType: "delivery" | "collection", status: typeof orderStatuses[number]) {
  if (["new", "accepted", "preparing", "cancelled"].includes(status)) return true;
  if (orderType === "delivery") return ["out_for_delivery", "delivered"].includes(status);
  return ["ready_for_collection", "collected"].includes(status);
}
