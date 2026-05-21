export type UserRole = "admin" | "staff";

export type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready_for_pickup"
  | "completed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "paid";
export type PaymentMethod = "pay_in_store";
export type PickupType = "asap" | "scheduled";

export type SelectionType = "single" | "multiple";

export interface Shop {
  id: string;
  name: string;
  currency: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedOptionIds: string[];
  notes?: string;
}
