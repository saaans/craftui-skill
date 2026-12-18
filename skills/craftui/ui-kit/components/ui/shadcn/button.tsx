import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const shadcnButtonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition-[opacity,transform,background-color,border-color] duration-150 hover:opacity-90 active:scale-[0.975] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-transparent text-[var(--primary-foreground)] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.25)]",
        secondary:
          "bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        outline:
          "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]",
        ghost:
          "bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]",
        link: "bg-transparent text-[var(--foreground)] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-9 px-4 text-xs",
        lg: "h-10 px-5 text-xs",
        icon: "h-8 w-8 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ShadcnButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof shadcnButtonVariants> {
  asChild?: boolean;
}

const ShadcnButton = React.forwardRef<HTMLButtonElement, ShadcnButtonProps>(
  ({ className, variant, size, asChild = false, style, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(shadcnButtonVariants({ variant, size, className }))}
        style={{
          borderRadius: "var(--radius-btn)",
          ...(variant === "default" || !variant
            ? {
                backgroundImage:
                  "var(--primary-bg, linear-gradient(var(--primary), var(--primary))), var(--primary-border, linear-gradient(var(--primary), var(--primary)))",
                backgroundOrigin: "padding-box, border-box",
                backgroundClip: "padding-box, border-box",
                backgroundColor: "var(--primary)",
              }
            : {}),
          ...style,
        }}
        {...props}
      />
    );
  }
);
ShadcnButton.displayName = "ShadcnButton";

export { ShadcnButton, shadcnButtonVariants };
