import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const shadcnBadgeVariants = cva(
  "inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border)] bg-[var(--badge-bg)] text-[var(--badge-foreground)]",
        secondary:
          "border-transparent bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        outline:
          "border-[var(--border)] bg-transparent text-[var(--foreground)]",
        positive:
          "border-[var(--border)] bg-[var(--positive-bg)] text-[var(--positive-foreground)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface ShadcnBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof shadcnBadgeVariants> {}

function ShadcnBadge({
  className,
  variant,
  style,
  ...props
}: ShadcnBadgeProps) {
  return (
    <span
      className={cn(shadcnBadgeVariants({ variant }), className)}
      style={{
        borderRadius: "var(--radius-badge)",
        ...style,
      }}
      {...props}
    />
  );
}

export { ShadcnBadge, shadcnBadgeVariants };
