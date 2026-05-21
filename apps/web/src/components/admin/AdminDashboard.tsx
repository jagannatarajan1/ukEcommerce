import Link from "next/link";
import { buttonVariants } from "@repo/ui";
import { adminActions, dashboardStats } from "@/mocks/admin";

export function AdminDashboard() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Shop summary">
        {dashboardStats.map((stat) => (
          <article key={stat.label} className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.helper}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3" aria-labelledby="admin-actions-title">
        <div className="lg:col-span-1">
          <h2 id="admin-actions-title" className="text-xl font-semibold">Admin workspace</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            These cards map directly to the MVP owner tasks: catalog control, order visibility, and invoice records.
          </p>
        </div>
        <div className="grid gap-4 lg:col-span-2">
          {adminActions.map((action) => (
            <article key={action.href} className="rounded-lg border border-border bg-card p-5 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold">{action.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{action.description}</p>
                </div>
                <Link href={action.href} className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Open
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
