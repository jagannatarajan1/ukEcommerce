import Link from "next/link";
import { Button, buttonVariants } from "@repo/ui";
import { cartItems, customerCategories, recommendedItems } from "@/mocks/customer";

export function CustomerHome() {
  return (
    <main className="min-h-screen bg-muted/30">
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
          <div className="flex min-h-[360px] flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-wide text-primary">
              Pickup only · Pay in store
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Order ahead and collect fresh from the counter.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Browse the live menu, customize your pizza, and place a guest pickup order without creating an account.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className={buttonVariants({ className: "w-full sm:w-auto" })}>
                Browse menu
              </a>
              <Link
                href="/checkout"
                className={buttonVariants({ variant: "outline", className: "w-full sm:w-auto" })}
              >
                Review cart
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-border bg-background p-5 shadow-sm" aria-label="Current cart preview">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Your pickup order</h2>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                Draft
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {cartItems.map((item) => (
                <div key={item.name} className="flex justify-between gap-4 border-b border-border pb-4 last:border-0">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                  <p className="font-medium">{item.price}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>£19.30</span>
            </div>
            <Link
              href="/checkout"
              className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Continue to checkout
            </Link>
          </aside>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Recommended today</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Starter catalog cards. These will be replaced with live products from Supabase.
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Menu categories">
            {customerCategories.map((category) => (
              <button
                key={category}
                type="button"
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recommendedItems.map((item) => (
            <article key={item.name} className="flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-14 items-center justify-center rounded-md bg-secondary text-xl" aria-hidden="true">
                  🍕
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {item.badge}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-lg font-semibold">{item.price}</span>
                <Button size="sm">Customize</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
