"use server";

import { createOrderSchema, type CreateOrderInput } from "@repo/validators";

export async function createOrder(input: CreateOrderInput) {
  const parsed = createOrderSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid order input" } as const;
  }

  const shopId = process.env.DEFAULT_SHOP_ID;

  if (!shopId) {
    return { ok: false, error: "Shop is not configured" } as const;
  }

  // TODO: Load products/options for `shopId`, recalculate prices server-side,
  // allocate order number, create order + order items in one Prisma transaction.
  return { ok: false, error: "Order creation is not implemented yet" } as const;
}
