import { z } from "zod";

export const selectedCartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(50),
  selectedOptionIds: z.array(z.string().min(1)).default([]),
  notes: z.string().max(500).optional(),
});

export const createOrderSchema = z
  .object({
    customerName: z.string().min(1).max(120),
    customerPhone: z.string().min(5).max(30),
    customerEmail: z.string().email().optional().or(z.literal("")),
    orderType: z.enum(["delivery", "collection"]),
    fulfilmentTiming: z.enum(["asap", "scheduled"]),
    scheduledFor: z.string().datetime().optional(),
    deliveryAddress1: z.string().max(160).optional(),
    deliveryAddress2: z.string().max(160).optional(),
    deliveryCity: z.string().max(80).optional(),
    deliveryPostcode: z.string().max(12).optional(),
    deliveryNotes: z.string().max(500).optional(),
    notes: z.string().max(1000).optional(),
    items: z.array(selectedCartItemSchema).min(1),
  })
  .superRefine((value, ctx) => {
    if (value.orderType !== "delivery") return;

    if (!value.deliveryAddress1?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["deliveryAddress1"],
        message: "Delivery address is required",
      });
    }

    if (!value.deliveryPostcode?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["deliveryPostcode"],
        message: "Delivery postcode is required",
      });
    }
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
