import * as React from "react";
import { cn } from "@/lib/utils";

const ShadcnInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, style, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex h-9 w-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-none",
      className
    )}
    style={{
      borderRadius: "var(--radius-input)",
      ...style,
    }}
    {...props}
  />
));
ShadcnInput.displayName = "ShadcnInput";

export { ShadcnInput };
