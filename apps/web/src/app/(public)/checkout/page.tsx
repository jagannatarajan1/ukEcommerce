import Link from "next/link";
import { buttonVariants } from "@repo/ui";
import { PageHeader } from "@/components/site/PageHeader";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Guest checkout"
        title="Pickup details"
        description="Customers will enter their name, phone number, optional email, pickup timing, and notes before placing a pay-in-store order."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <section className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Customer information</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {['Name', 'Phone', 'Email optional', 'Pickup time'].map((label) => (
              <label key={label} className="grid gap-2 text-sm font-medium">
                {label}
                <input
                  disabled
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm text-muted-foreground"
                  placeholder="Form field placeholder"
                />
              </label>
            ))}
          </div>
        </section>
        <aside className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Order summary</h2>
          <p className="mt-2 text-sm text-muted-foreground">Cart pricing will be recalculated on the server before order creation.</p>
          <Link href="/" className={buttonVariants({ className: "mt-6 w-full" })}>
            Back to menu
          </Link>
        </aside>
      </div>
    </main>
  );
}
