"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button, buttonVariants } from "@repo/ui";
import type { MenuCategoryView } from "@/lib/menu/get-menu";
import { formatMoney, type StarterMenuItem } from "@/lib/menu/starter-menu";

type CartLine = StarterMenuItem & { quantity: number };
const CART_KEY = "pizza-guys-cart-v1";

export function OrderingPageClient({ categories }: { categories: MenuCategoryView[] }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const stored = window.localStorage.getItem(CART_KEY);
    if (stored) setCart(JSON.parse(stored) as CartLine[]);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const items = useMemo(() => categories.flatMap((category) => category.items), [categories]);
  const visibleItems = activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(item: StarterMenuItem) {
    setCart((current) => {
      const existing = current.find((line) => line.id === item.id);
      if (existing) {
        return current.map((line) => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line);
      }
      return [...current, { ...item, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, quantity: number) {
    setCart((current) => current.flatMap((line) => line.id === id ? quantity > 0 ? [{ ...line, quantity }] : [] : [line]));
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
          <div className="flex min-h-[360px] flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-wide text-primary">Delivery & collection · Online payment later</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Order fresh pizza without leaving our website.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Browse the menu, add favourites to your basket, choose delivery or collection, and track every stage after ordering.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className={buttonVariants({ className: "w-full sm:w-auto" })}>Browse menu</a>
              <Link href="/checkout" className={buttonVariants({ variant: "outline", className: "w-full sm:w-auto" })}>Review basket</Link>
            </div>
          </div>

          <aside className="rounded-lg border border-border bg-background p-5 shadow-sm" aria-label="Current basket preview">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Your basket</h2>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">{itemCount} items</span>
            </div>
            <div className="mt-5 space-y-4">
              {cart.length === 0 ? (
                <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">Your basket is empty. Add an item from the menu to start.</p>
              ) : cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 border-b border-border pb-4 last:border-0">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button type="button" variant="outline" size="sm" aria-label={`Decrease ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                      <span className="min-w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <Button type="button" variant="outline" size="sm" aria-label={`Increase ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                    </div>
                  </div>
                  <p className="font-medium">{formatMoney(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between text-base font-semibold"><span>Total</span><span>{formatMoney(total)}</span></div>
            <Link href="/checkout" className={buttonVariants({ className: "mt-5 w-full" })}>Continue to checkout</Link>
          </aside>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Menu</h2>
            <p className="mt-1 text-sm text-muted-foreground">Pizza Guys starter catalogue. Prices are shown in GBP.</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Menu categories">
            {["All", ...categories.map((category) => category.name)].map((category) => (
              <button key={category} type="button" onClick={() => setActiveCategory(category)} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground" aria-pressed={activeCategory === category}>{category}</button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article key={item.id} className="flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-14 items-center justify-center rounded-md bg-secondary text-xl" aria-hidden="true">🍕</div>
                {item.badge ? <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{item.badge}</span> : null}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{item.description ?? item.category}</p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-lg font-semibold">{formatMoney(item.price)}</span>
                <Button size="sm" type="button" onClick={() => addToCart(item)}>Add</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export { CART_KEY };
