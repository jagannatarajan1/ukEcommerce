import { Button } from "@repo/ui";
import { orderBoardColumns } from "@/mocks/staff";

export function OrderBoard() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Realtime listener ready
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Refresh</Button>
          <Button size="sm">Sound on</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {orderBoardColumns.map((column) => (
          <section key={column.title} className="min-h-[320px] rounded-lg border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="font-semibold">{column.title}</h2>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {column.count}
              </span>
            </header>

            <div className="space-y-3 p-3">
              {column.orders.length === 0 ? (
                <div className="rounded-md border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                  No orders in this stage.
                </div>
              ) : (
                column.orders.map((order) => (
                  <article key={order.id} className="rounded-md border border-border bg-background p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{order.id}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{order.customer}</p>
                      </div>
                      <span className="text-sm font-medium">{order.total}</span>
                    </div>
                    <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <dt className="text-muted-foreground">Items</dt>
                        <dd className="font-medium">{order.items}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Pickup</dt>
                        <dd className="font-medium">{order.time}</dd>
                      </div>
                    </dl>
                    <Button className="mt-4 w-full" size="sm">View order</Button>
                  </article>
                ))
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
