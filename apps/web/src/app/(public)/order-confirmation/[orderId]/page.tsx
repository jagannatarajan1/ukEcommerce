import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { buttonVariants } from "@repo/ui";
import { formatMoney } from "@/lib/menu/starter-menu";

interface OrderConfirmationPageProps {
  params: Promise<{ orderId: string }>;
}

const deliverySteps = [
  { status: "accepted", label: "Order accepted" },
  { status: "preparing", label: "Cooking in progress" },
  { status: "out_for_delivery", label: "Out for delivery" },
  { status: "delivered", label: "Delivered" },
] as const;

const collectionSteps = [
  { status: "accepted", label: "Order accepted" },
  { status: "preparing", label: "Cooking in progress" },
  { status: "ready_for_collection", label: "Ready for collection" },
  { status: "collected", label: "Collected" },
] as const;

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { orderId } = await params;
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!order) notFound();

  const steps = order.orderType === "delivery" ? deliverySteps : collectionSteps;
  const activeIndex = steps.findIndex((step) => step.status === order.status);

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-6 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">Order confirmed</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">We received your order.</h1>
        <p className="mt-3 text-muted-foreground">Order number: #{order.orderNumber}</p>
        <div className="mt-6 rounded-md border border-border bg-muted/40 p-4 text-sm leading-6">
          Payment is handled offline for now. Staff will update this tracker as your order moves through the kitchen.
        </div>

        <ol className="mt-6 space-y-3" aria-label="Order progress">
          {steps.map((step, index) => {
            const complete = activeIndex >= index;
            return (
              <li key={step.status} className="flex items-center gap-3 text-sm">
                <span className={`flex size-7 items-center justify-center rounded-full border font-medium ${complete ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>
                  {complete ? "✓" : index + 1}
                </span>
                <span className={complete ? "font-medium" : "text-muted-foreground"}>{step.label}</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 border-t border-border pt-5">
          <h2 className="font-semibold">Order summary</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span>{item.quantity}× {item.productName}</span>
                <span>{formatMoney(item.itemTotal)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatMoney(order.total)}</span>
          </p>
        </div>

        <Link href="/" className={buttonVariants({ className: "mt-6" })}>
          Back to menu
        </Link>
      </section>
    </main>
  );
}
