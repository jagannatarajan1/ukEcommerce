import { redirect } from "next/navigation";
import type { UserRole } from "@repo/types";
import { getCurrentUser } from "./get-current-user";

interface RequireRoleOptions {
  shopId?: string;
}

export async function requireRole(allowedRoles: UserRole[], options: RequireRoleOptions = {}) {
  const user = await getCurrentUser();
  const targetShopId = options.shopId ?? process.env.DEFAULT_SHOP_ID;
  const membership = targetShopId
    ? user?.memberships.find((item) => item.shopId === targetShopId)
    : user?.memberships[0];

  if (!user || !membership) {
    redirect("/login");
  }

  if (!allowedRoles.includes(membership.role)) {
    redirect("/unauthorized");
  }

  return { user, membership };
}
