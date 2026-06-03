"use server";

import { prisma } from "@repo/db";
import { createOrderSchema, type CreateOrderInput } from "@repo/validators";
import { starterMenuItems } from "@/lib/menu/starter-menu";

export async function createOrder(input: CreateOrderInput) {
  const parsed = createOrderSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Invalid order input" } as const;
  }

  try {
    const shop = process.env.DEFAULT_SHOP_ID
      ? await prisma.shop.findUnique({ where: { id: process.env.DEFAULT_SHOP_ID } })
      : await prisma.shop.findFirst({ where: { isActive: true } });

    if (!shop) {
      return { ok: false, error: "Shop is not configured" } as const;
    }

    const productIds = [...new Set(parsed.data.items.map((item) => item.productId))];
    const optionIds = [...new Set(parsed.data.items.flatMap((item) => item.selectedOptionIds))];
    const starterAliases = new Map(starterMenuItems.map((item) => [item.id, item.name]));
    const starterNames = productIds
      .map((productId) => starterAliases.get(productId))
      .filter((name): name is string => Boolean(name));

    const [products, options] = await Promise.all([
      prisma.product.findMany({
        where: {
          shopId: shop.id,
          isAvailable: true,
          isOutOfStock: false,
          OR: [{ id: { in: productIds } }, { name: { in: starterNames } }],
        },
      }),
      optionIds.length > 0
        ? prisma.customizationOption.findMany({
            where: {
              id: { in: optionIds },
              isAvailable: true,
              group: { shopId: shop.id, isActive: true },
            },
            include: { group: true },
          })
        : Promise.resolve([]),
    ]);

    const productsById = new Map(products.map((product) => [product.id, product]));
    const productsByName = new Map(products.map((product) => [product.name, product]));
    const resolvedProductsByInputId = new Map(
      productIds.flatMap((productId) => {
        const product = productsById.get(productId) ?? productsByName.get(starterAliases.get(productId) ?? "");
        return product ? [[productId, product] as const] : [];
      })
    );
    const optionsById = new Map(options.map((option) => [option.id, option]));

    if (resolvedProductsByInputId.size !== productIds.length) {
      return { ok: false, error: "One or more basket items are unavailable. Please clear your basket and try again." } as const;
    }

    if (optionsById.size !== optionIds.length) {
      return { ok: false, error: "One or more selected options are unavailable" } as const;
    }

    const orderItems = parsed.data.items.map((item) => {
      const product = resolvedProductsByInputId.get(item.productId);
      if (!product) throw new Error("Product lookup failed");

      const selectedOptions = item.selectedOptionIds.map((optionId) => {
        const option = optionsById.get(optionId);
        if (!option) throw new Error("Option lookup failed");
        return option;
      });

      const optionTotal = selectedOptions.reduce((sum, option) => sum + option.priceDelta, 0);
      const unitPrice = product.basePrice + optionTotal;
      const itemTotal = unitPrice * item.quantity;

      return {
        product,
        selectedOptions,
        quantity: item.quantity,
        notes: item.notes,
        itemTotal,
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + item.itemTotal, 0);
    const deliveryFee = parsed.data.orderType === "delivery" ? 250 : 0;
    const total = subtotal + deliveryFee;
    const orderDate = dateOnly(new Date());

    const order = await prisma.$transaction(async (tx) => {
      const counter = await tx.orderCounter.upsert({
        where: { shopId_scopeDate: { shopId: shop.id, scopeDate: orderDate } },
        create: { shopId: shop.id, scopeDate: orderDate, nextValue: 2 },
        update: { nextValue: { increment: 1 } },
      });

      const orderNumber = counter.nextValue - 1;

      return tx.order.create({
        data: {
          shopId: shop.id,
          orderDate,
          orderNumber,
          customerName: parsed.data.customerName.trim(),
          customerPhone: parsed.data.customerPhone.trim(),
          customerEmail: parsed.data.customerEmail?.trim() || null,
          orderType: parsed.data.orderType,
          fulfilmentTiming: parsed.data.fulfilmentTiming,
          scheduledFor: parsed.data.scheduledFor ? new Date(parsed.data.scheduledFor) : null,
          deliveryAddress1: parsed.data.deliveryAddress1?.trim() || null,
          deliveryAddress2: parsed.data.deliveryAddress2?.trim() || null,
          deliveryCity: parsed.data.deliveryCity?.trim() || null,
          deliveryPostcode: parsed.data.deliveryPostcode?.trim().toUpperCase() || null,
          deliveryNotes: parsed.data.deliveryNotes?.trim() || null,
          subtotal,
          deliveryFee,
          total,
          notes: parsed.data.notes?.trim() || null,
          items: {
            create: orderItems.map((item) => ({
              productId: item.product.id,
              productName: item.product.name,
              quantity: item.quantity,
              basePrice: item.product.basePrice,
              itemTotal: item.itemTotal,
              notes: item.notes?.trim() || null,
              customizations: {
                create: item.selectedOptions.map((option) => ({
                  optionId: option.id,
                  groupName: option.group.name,
                  optionName: option.name,
                  priceDelta: option.priceDelta,
                })),
              },
            })),
          },
        },
      });
    });

    return { ok: true, orderId: order.id, orderNumber: order.orderNumber } as const;
  } catch (error) {
    console.error("Failed to create order", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return {
      ok: false,
      error: process.env.NODE_ENV === "development"
        ? `Order creation failed: ${message}`
        : "Order creation failed. Please try again.",
    } as const;
  }
}

function dateOnly(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}
