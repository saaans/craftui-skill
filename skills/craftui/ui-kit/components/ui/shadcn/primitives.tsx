import * as React from "react";
import { cn } from "@/lib/utils";

function TabsList({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center gap-1 border border-[var(--border)] bg-[var(--secondary)] p-1",
        className
      )}
      style={{
        borderRadius: "var(--radius-input)",
        ...style,
      }}
      {...props}
    />
  );
}

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

function TabsTrigger({
  className,
  active,
  style,
  type = "button",
  ...props
}: TabsTriggerProps) {
  return (
    <button
      role="tab"
      type={type}
      aria-selected={active}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap px-2.5 py-1 text-[11px] font-medium transition-colors",
        active
          ? "bg-[var(--card)] text-[var(--foreground)] font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
          : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
        className
      )}
      style={{
        borderRadius: "calc(var(--radius-input) - 2px)",
        ...style,
      }}
      {...props}
    />
  );
}

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <div
      role="separator"
      className={cn(
        "shrink-0 bg-[var(--border)]",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className
      )}
      {...props}
    />
  );
}

function Avatar({
  src,
  alt = "User avatar",
  initials,
  bgColor,
  size = "sm",
  className,
}: {
  src?: string;
  alt?: string;
  initials?: string;
  bgColor?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "lg" ? "h-11 w-11" : size === "md" ? "h-9 w-9" : "h-7 w-7";
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--secondary)] text-[10px] font-bold text-[var(--foreground)]",
        sizeClass,
        className
      )}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      {src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        initials
      )}
    </span>
  );
}

function Switch({
  checked = false,
  onCheckedChange,
  className,
}: {
  checked?: boolean;
  onCheckedChange?: (next: boolean) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        "inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200",
        checked ? "bg-[var(--primary)]" : "bg-[var(--border)]",
        className
      )}
    >
      <span
        className={cn(
          "h-4 w-4 rounded-full transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
          checked ? "translate-x-4" : "translate-x-0"
        )}
        style={{
          backgroundColor: checked
            ? "var(--primary-foreground)"
            : "var(--card)",
        }}
      />
    </button>
  );
}

export { TabsList, TabsTrigger, Separator, Avatar, Switch };
