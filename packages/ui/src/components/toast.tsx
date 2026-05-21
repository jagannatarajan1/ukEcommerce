import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const toastVariants = cva("rounded-lg border p-4 text-sm shadow-sm", {
  variants: {
    variant: {
      default: "border-border bg-background text-foreground",
      success: "border-primary/20 bg-primary/10 text-foreground",
      destructive: "border-destructive/20 bg-destructive/10 text-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function Toast({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof toastVariants>) {
  return <div role="status" className={cn(toastVariants({ variant }), className)} {...props} />;
}

export { Toast, toastVariants };
