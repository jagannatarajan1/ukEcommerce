import Link from "next/link";
import { buttonVariants } from "@repo/ui";

interface ManagementPlaceholderProps {
  title: string;
  description: string;
  primaryAction: string;
}

export function ManagementPlaceholder({ title, description, primaryAction }: ManagementPlaceholderProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className={buttonVariants()}
          >
            {primaryAction}
          </button>
          <Link href="/admin/dashboard" className={buttonVariants({ variant: "outline" })}>
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
