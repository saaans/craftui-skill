"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, Settings, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full shrink-0 border-b border-[var(--border)] bg-[var(--background)] md:w-60 md:border-r md:border-b-0">
        <div className="flex h-14 items-center gap-2.5 border-b border-[var(--border)] px-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Pulse Metrics
          </span>
          <span className="ml-auto rounded bg-[var(--secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            v2.4
          </span>
        </div>

        <nav className="flex gap-1 p-3 md:flex-col" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium transition-colors",
                  active
                    ? "bg-[var(--secondary)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)]/60 hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-[var(--border)] p-4 md:mt-auto md:block">
          <div className="flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#38C6DE]" />
            <span>Obsidian Rail · Data Instrument</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 bg-[var(--background)]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div>
            <h1 className="text-xl font-medium tracking-[-0.02em] text-[var(--foreground)]">
              {title}
            </h1>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              {subtitle}
            </p>
          </div>
          {action ? <div>{action}</div> : null}
        </header>

        <div className="mx-auto max-w-5xl p-6">{children}</div>
      </main>
    </div>
  );
}
