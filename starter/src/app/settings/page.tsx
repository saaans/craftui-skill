"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  ShadcnBadge,
  ShadcnButton,
  ShadcnInput,
  Switch,
} from "@/components/ui/shadcn";

export default function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState("Northwind Ops");
  const [billingEmail, setBillingEmail] = useState("finance@northwind.example");
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [usageAlerts, setUsageAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell
      title="Account & Billing Shell"
      subtitle="Manage workspace identity, notification preferences, and billing contact."
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Workspace Profile</CardTitle>
            <CardDescription>
              Displayed on invoices, telemetry exports, and team invitations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-name"
                    className="block text-xs font-medium text-[var(--foreground)]"
                  >
                    Workspace name
                  </label>
                  <ShadcnInput
                    id="ws-name"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-email"
                    className="block text-xs font-medium text-[var(--foreground)]"
                  >
                    Billing email
                  </label>
                  <ShadcnInput
                    id="ws-email"
                    type="email"
                    value={billingEmail}
                    onChange={(e) => setBillingEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShadcnButton type="submit" size="sm">
                  {saved ? "Changes saved" : "Save workspace"}
                </ShadcnButton>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alerts &amp; Automation</CardTitle>
            <CardDescription>
              Keep your team informed before seat or event thresholds trigger.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium">Weekly metrics digest</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  Deliver Monday morning MRR and ingestion summaries.
                </p>
              </div>
              <Switch checked={weeklyDigest} onCheckedChange={setWeeklyDigest} />
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium">80% usage threshold alert</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  Notify billing contact when monthly API events exceed 80%.
                </p>
              </div>
              <Switch checked={usageAlerts} onCheckedChange={setUsageAlerts} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Current Subscription</CardTitle>
              <CardDescription>
                Scale Plan · 18 of 25 seats used · Renews Jan 1, 2027
              </CardDescription>
            </div>
            <ShadcnBadge variant="positive">Active</ShadcnBadge>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--muted-foreground)]">
              Ready to test craftui? Ask your AI agent to add a dedicated{" "}
              <code className="rounded bg-[var(--secondary)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--foreground)]">
                /billing
              </code>{" "}
              page linked from the sidebar using the Obsidian Rail rules.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
