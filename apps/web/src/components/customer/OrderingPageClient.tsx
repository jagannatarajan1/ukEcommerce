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
      if (existing) return current.map((line) => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { ...item, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, quantity: number) {
    setCart((current) => current.flatMap((line) => line.id === id ? quantity > 0 ? [{ ...line, quantity }] : [] : [line]));
  }

  return (
    <main className="min-h-screen bg-background pb-24 lg:pb-0">
      <section className="bg-[#171717] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex min-h-[360px] max-w-4xl flex-col justify-center">
            <p className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-black uppercase tracking-wide text-accent-foreground">
              Order direct · Delivery & collection
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Fresh pizza, hot deals, no third-party redirect.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
              Build your basket from the Pizza Guys menu, place a guest order, and follow the kitchen progress online.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className={buttonVariants({ className: "w-full bg-primary shadow-none hover:bg-primary/90 sm:w-auto" })}>Start order</a>
              <a href="#deals" className={buttonVariants({ variant: "outline", className: "w-full border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto" })}>View deals</a>
            </div>
            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3 text-sm">
              {[
                ["30–45", "min delivery"],
                ["ASAP", "collection"],
                ["£2.50", "delivery fee"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <dt className="text-lg font-black text-accent">{value}</dt>
                  <dd className="text-white/65">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="deals" className="border-b border-border bg-primary px-4 py-4 text-primary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-black">Today&apos;s favourites: Meal Deal 1, Pepperoni Feast, Texas BBQ</p>
          <a href="#menu" className="text-sm font-bold underline underline-offset-4">Add a deal</a>
        </div>
      </section>

      <section id="menu" className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-primary">Pizza Guys menu</p>
              <h2 className="mt-1 text-3xl font-black tracking-tight">Choose your food</h2>
              <p className="mt-1 text-sm text-muted-foreground">Tap a category, add items, then checkout as a guest.</p>
            </div>
          </div>

          <div className="sticky top-16 z-10 -mx-4 mt-5 flex gap-2 overflow-x-auto border-y border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0" role="list" aria-label="Menu categories">
            {["All", ...categories.map((category) => category.name)].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-muted-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            {visibleItems.map((item) => (
              <article key={item.id} className="group flex rounded-xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
                <div className="mr-4 flex size-20 shrink-0 items-center justify-center rounded-lg bg-secondary text-3xl ring-1 ring-border" aria-hidden="true">
                  {item.category.toLowerCase().includes("burger") ? "🍔" : item.category.toLowerCase().includes("drink") ? "🥤" : item.category.toLowerCase().includes("side") ? "🍟" : "🍕"}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-black leading-6">{item.name}</h3>
                    {item.badge ? <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-black text-accent-foreground">{item.badge}</span> : null}
                  </div>
                  <p className="mt-1 line-clamp-2 flex-1 text-sm leading-6 text-muted-foreground">{item.description ?? item.category}</p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-lg font-black text-primary">{formatMoney(item.price)}</span>
                    <Button size="sm" type="button" onClick={() => addToCart(item)}>Add</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="hidden lg:block">
          <BasketCard cart={cart} total={total} itemCount={itemCount} updateQuantity={updateQuantity} sticky />
        </div>
      </section>

      {itemCount > 0 ? (
        <Link href="/checkout" className="fixed inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-full bg-primary px-5 py-4 font-black text-primary-foreground shadow-lg lg:hidden">
          <span>Basket · {itemCount} items</span>
          <span>{formatMoney(total)}</span>
        </Link>
      ) : null}
    </main>
  );
}

function BasketCard({
  cart,
  total,
  itemCount,
  updateQuantity,
  sticky = false,
}: {
  cart: CartLine[];
  total: number;
  itemCount: number;
  sticky?: boolean;
  updateQuantity: (id: string, quantity: number) => void;
}) {
  return (
    <aside className={`${sticky ? "sticky top-24" : ""} rounded-xl border border-border bg-card p-5 text-card-foreground shadow-lg`} aria-label="Current basket preview">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black">Your basket</h2>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-black text-secondary-foreground">{itemCount} items</span>
      </div>
      <div className="mt-5 space-y-4">
        {cart.length === 0 ? (
          <p className="rounded-md border border-dashed border-border bg-muted/50 p-4 text-sm text-muted-foreground">Your basket is empty. Add an item from the menu to start.</p>
        ) : cart.map((item) => (
          <div key={item.id} className="flex justify-between gap-4 border-b border-border pb-4 last:border-0">
            <div>
              <p className="font-bold">{item.name}</p>
              <div className="mt-2 flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" aria-label={`Decrease ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                <span className="min-w-6 text-center text-sm font-black">{item.quantity}</span>
                <Button type="button" variant="outline" size="sm" aria-label={`Increase ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
              </div>
            </div>
            <p className="font-black">{formatMoney(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-lg font-black"><span>Total</span><span className="text-primary">{formatMoney(total)}</span></div>
      <Link href="/checkout" className={buttonVariants({ className: "mt-5 w-full" })}>Continue to checkout</Link>
    </aside>
  );
}

export { CART_KEY };
