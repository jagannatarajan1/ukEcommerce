import Link from "next/link";
import { buttonVariants } from "@repo/ui";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-md rounded-lg border border-border bg-card p-6 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">Access denied</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Your account does not have permission to view this page.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-6 w-full" })}>
          Back to menu
        </Link>
      </section>
    </main>
  );
}
