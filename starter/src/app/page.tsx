import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ShadcnBadge,
  ShadcnButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/shadcn";

const METRICS = [
  { label: "Net MRR", value: "$148,920", delta: "+18.4%" },
  { label: "Active Seats", value: "3,412", delta: "+9.2%" },
  { label: "API Events (24h)", value: "1.84M", delta: "+12.1%" },
  { label: "P95 Ingestion", value: "42 ms", delta: "-6.0%" },
];

const MONTHLY_BARS = [
  { month: "Jan", height: 38 },
  { month: "Feb", height: 44 },
  { month: "Mar", height: 41 },
  { month: "Apr", height: 55 },
  { month: "May", height: 52 },
  { month: "Jun", height: 66 },
  { month: "Jul", height: 64 },
  { month: "Aug", height: 74 },
  { month: "Sep", height: 79 },
  { month: "Oct", height: 86 },
  { month: "Nov", height: 92 },
  { month: "Dec", height: 98 },
];

const RECENT_EVENTS = [
  { id: "EVT-9401", workspace: "Northwind Ops", plan: "Scale", events: "248,120", status: "Healthy" },
  { id: "EVT-9400", workspace: "Kestrel Labs", plan: "Team", events: "114,900", status: "Healthy" },
  { id: "EVT-9399", workspace: "Bramble Data", plan: "Scale", events: "312,450", status: "Healthy" },
  { id: "EVT-9398", workspace: "Halden Studio", plan: "Team", events: "64,210", status: "Healthy" },
];

export default function DashboardPage() {
  return (
    <AppShell
      title="Pulse Metrics Overview"
      subtitle="Live revenue telemetry and workspace ingestion across production clusters."
      action={
        <ShadcnButton size="sm" asChild>
          <Link href="/settings">Workspace settings</Link>
        </ShadcnButton>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((item) => (
            <Card key={item.label} className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--muted-foreground)]">
                  {item.label}
                </span>
                <ShadcnBadge variant="positive" className="tabular-nums">
                  {item.delta}
                </ShadcnBadge>
              </div>
              <p className="mt-2 font-mono text-2xl font-medium tabular-nums tracking-tight">
                {item.value}
              </p>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recurring Revenue Trajectory</CardTitle>
              <CardDescription>Last 12 billing cycles (USD)</CardDescription>
            </div>
            <ShadcnBadge variant="secondary">FY 2026</ShadcnBadge>
          </CardHeader>
          <CardContent>
            <div className="flex h-44 items-end gap-2 pt-4">
              {MONTHLY_BARS.map((bar, idx) => (
                <div
                  key={bar.month}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div
                    className="w-full rounded-sm transition-colors"
                    style={{
                      height: `${bar.height * 1.3}px`,
                      backgroundColor:
                        idx >= 9 ? "var(--primary)" : "var(--secondary)",
                    }}
                  />
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Workspaces</CardTitle>
            <CardDescription>
              Highest-volume accounts in the past 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event ID</TableHead>
                  <TableHead>Workspace</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Events</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {RECENT_EVENTS.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-[var(--muted-foreground)]">
                      {row.id}
                    </TableCell>
                    <TableCell className="font-medium">{row.workspace}</TableCell>
                    <TableCell>{row.plan}</TableCell>
                    <TableCell className="font-mono tabular-nums">
                      {row.events}
                    </TableCell>
                    <TableCell>
                      <ShadcnBadge variant="positive">{row.status}</ShadcnBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
