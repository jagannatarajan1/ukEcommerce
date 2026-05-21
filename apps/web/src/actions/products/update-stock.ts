"use server";

import { z } from "zod";
import { requireRole } from "@/lib/auth/require-role";

const updateStockSchema = z.object({
  productId: z.string().min(1),
  isOutOfStock: z.boolean(),
});

export async function updateStock(input: z.infer<typeof updateStockSchema>) {
  const parsed = updateStockSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid stock input" } as const;
  }

  await requireRole(["admin"]);

  // TODO: Validate shop ownership and update product stock state in Prisma.
  return { ok: false, error: "Stock updates are not implemented yet" } as const;
}
