"use server";

import { productSchema, type ProductInput } from "@repo/validators";
import { requireRole } from "@/lib/auth/require-role";

export async function createProduct(input: ProductInput) {
  const parsed = productSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid product input" } as const;
  }

  await requireRole(["admin"]);

  // TODO: Validate shop ownership and create product in Prisma.
  return { ok: false, error: "Product creation is not implemented yet" } as const;
}
