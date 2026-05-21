import { z } from "zod";

export const selectedCartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(50),
  selectedOptionIds: z.array(z.string().min(1)).default([]),
  notes: z.string().max(500).optional(),
});

export const createOrderSchema = z.object({
  customerName: z.string().min(1).max(120),
  customerPhone: z.string().min(5).max(30),
  customerEmail: z.string().email().optional().or(z.literal("")),
  pickupType: z.enum(["asap", "scheduled"]),
  scheduledPickupAt: z.string().datetime().optional(),
  notes: z.string().max(1000).optional(),
  items: z.array(selectedCartItemSchema).min(1),
});

export const productSchema = z.object({
  shopId: z.string().min(1),
  categoryId: z.string().min(1),
  name: z.string().min(1).max(160),
  description: z.string().max(1000).optional(),
  basePrice: z.number().int().nonnegative(),
  imagePath: z.string().optional(),
  isAvailable: z.boolean().default(true),
  isOutOfStock: z.boolean().default(false),
  isRecommended: z.boolean().default(false),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type ProductInput = z.infer<typeof productSchema>;
