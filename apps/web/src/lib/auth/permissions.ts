import type { UserRole } from "@repo/types";

const routeRoleMap: Record<"admin" | "staff", UserRole[]> = {
  admin: ["admin"],
  staff: ["admin", "staff"],
};

export function canAccessAdmin(role: UserRole) {
  return routeRoleMap.admin.includes(role);
}

export function canAccessStaff(role: UserRole) {
  return routeRoleMap.staff.includes(role);
}

export function canManageCatalog(role: UserRole) {
  return role === "admin";
}

export function canUpdateOrders(role: UserRole) {
  return role === "admin" || role === "staff";
}
