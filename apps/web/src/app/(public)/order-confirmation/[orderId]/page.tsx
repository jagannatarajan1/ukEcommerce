import Link from "next/link";
import { buttonVariants } from "@repo/ui";

interface OrderConfirmationPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { orderId } = await params;

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-6 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">Order confirmed</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">We received your pickup order.</h1>
        <p className="mt-3 text-muted-foreground">Order number: {orderId}</p>
        <div className="mt-6 rounded-md border border-border bg-muted/40 p-4 text-sm leading-6">
          Please pay in store when you collect your order. The staff board will update as your order moves through preparation.
        </div>
        <Link href="/" className={buttonVariants({ className: "mt-6" })}>
          Back to menu
        </Link>
      </section>
    </main>
  );
}
