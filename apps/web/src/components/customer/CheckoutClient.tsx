"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button, buttonVariants } from "@repo/ui";
import { createOrder } from "@/actions/orders/create-order";
import { CART_KEY } from "./OrderingPageClient";
import { formatMoney, type StarterMenuItem } from "@/lib/menu/starter-menu";

type CartLine = StarterMenuItem & { quantity: number };
type OrderType = "delivery" | "collection";

export function CheckoutClient() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(CART_KEY);
    if (stored) setCart(JSON.parse(stored) as CartLine[]);
  }, []);

  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const deliveryFee = orderType === "delivery" ? 250 : 0;
  const total = subtotal + deliveryFee;

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Your basket is empty.");
      return;
    }

    setIsPending(true);
    const formData = new FormData(event.currentTarget);

    const result = await createOrder({
      customerName: String(formData.get("customerName") ?? ""),
      customerPhone: String(formData.get("customerPhone") ?? ""),
      customerEmail: String(formData.get("customerEmail") ?? ""),
      orderType,
      fulfilmentTiming: "asap",
      deliveryAddress1: String(formData.get("deliveryAddress1") ?? ""),
      deliveryAddress2: String(formData.get("deliveryAddress2") ?? ""),
      deliveryCity: String(formData.get("deliveryCity") ?? ""),
      deliveryPostcode: String(formData.get("deliveryPostcode") ?? ""),
      deliveryNotes: String(formData.get("deliveryNotes") ?? ""),
      notes: String(formData.get("notes") ?? ""),
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        selectedOptionIds: [],
      })),
    });

    if (!result.ok) {
      setIsPending(false);
      setError(result.error);
      return;
    }

    window.localStorage.removeItem(CART_KEY);
    setCart([]);
    window.location.assign(`/order-confirmation/${result.orderId}`);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
      <form onSubmit={submitOrder} className="space-y-6">
        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-wide text-primary">Step 1</p>
          <h2 className="mt-1 text-2xl font-black">Customer information</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Name
              <input name="customerName" required className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="name" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Phone
              <input name="customerPhone" required className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="tel" />
            </label>
            <label className="grid gap-2 text-sm font-medium sm:col-span-2">
              Email optional
              <input name="customerEmail" type="email" className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="email" />
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-wide text-primary">Step 2</p>
          <h2 className="mt-1 text-2xl font-black">Delivery or collection</h2>
          <fieldset className="mt-5 grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">Choose delivery or collection</legend>
            {(["delivery", "collection"] as const).map((type) => (
              <label key={type} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background p-4 text-sm font-bold has-[:checked]:border-primary has-[:checked]:bg-primary/10">
                <input type="radio" name="orderType" value={type} checked={orderType === type} onChange={() => setOrderType(type)} className="size-4" />
                <span className="capitalize">{type}</span>
              </label>
            ))}
          </fieldset>

          {orderType === "delivery" ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium sm:col-span-2">Address line 1<input name="deliveryAddress1" required className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="address-line1" /></label>
              <label className="grid gap-2 text-sm font-medium sm:col-span-2">Address line 2 optional<input name="deliveryAddress2" className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="address-line2" /></label>
              <label className="grid gap-2 text-sm font-medium">Town/city<input name="deliveryCity" className="h-10 rounded-md border border-input bg-background px-3 text-sm" autoComplete="address-level2" /></label>
              <label className="grid gap-2 text-sm font-medium">Postcode<input name="deliveryPostcode" required className="h-10 rounded-md border border-input bg-background px-3 text-sm uppercase" autoComplete="postal-code" /></label>
              <label className="grid gap-2 text-sm font-medium sm:col-span-2">Delivery notes optional<textarea name="deliveryNotes" rows={3} className="rounded-md border border-input bg-background px-3 py-2 text-sm" /></label>
            </div>
          ) : (
            <p className="mt-5 rounded-md border border-border bg-muted/40 p-4 text-sm text-muted-foreground">Collection orders are prepared ASAP. Staff will mark the order as ready for collection.</p>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <label className="grid gap-2 text-sm font-medium">
            Order notes optional
            <textarea name="notes" rows={3} className="rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Allergy notes or preparation requests" />
          </label>
          {error ? <p role="alert" className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p> : null}
          <Button type="submit" disabled={isPending || cart.length === 0} className="mt-5 w-full font-black sm:w-auto">
            {isPending ? "Placing order..." : "Place order"}
          </Button>
        </section>
      </form>

      <aside className="h-fit rounded-xl border border-border bg-card p-6 shadow-lg lg:sticky lg:top-24">
        <h2 className="text-xl font-black">Order summary</h2>
        <div className="mt-5 space-y-4">
          {cart.length === 0 ? <p className="text-sm text-muted-foreground">Your basket is empty.</p> : cart.map((item) => (
            <div key={item.id} className="flex justify-between gap-4 border-b border-border pb-3 last:border-0">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Qty {item.quantity}</p>
              </div>
              <p className="font-medium">{formatMoney(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery fee</dt><dd>{formatMoney(deliveryFee)}</dd></div>
          <div className="flex justify-between border-t border-border pt-3 text-lg font-black"><dt>Total</dt><dd className="text-primary">{formatMoney(total)}</dd></div>
        </dl>
        <Link href="/" className={buttonVariants({ variant: "outline", className: "mt-6 w-full" })}>Back to menu</Link>
      </aside>
    </div>
  );
}
