"use server";

import { z } from "zod";
import { requireRole } from "@/lib/auth/require-role";

const updateOrderStatusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(["new", "accepted", "preparing", "ready_for_pickup", "completed", "cancelled"]),
});

export async function updateOrderStatus(input: z.infer<typeof updateOrderStatusSchema>) {
  const parsed = updateOrderStatusSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid order status input" } as const;
  }

  await requireRole(["admin", "staff"]);

  // TODO: Validate shop ownership, enforce status transitions, update order in Prisma.
  return { ok: false, error: "Order status updates are not implemented yet" } as const;
}
