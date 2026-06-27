import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight, ArrowDownRight, Users, AlertTriangle, Wallet, Clock, ArrowRight,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { dashboardMetrics, collectionsByMonth, channelBreakdown, transactions, formatNGN } from "@/lib/schoolfees/mock";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — SchoolFees Gateway" }] }),
  component: Dashboard,
});

const COLORS = ["oklch(0.55 0.18 155)", "oklch(0.62 0.15 220)", "oklch(0.7 0.17 65)", "oklch(0.6 0.2 25)"];

function Dashboard() {
  const m = dashboardMetrics();
  const trend = collectionsByMonth();
  const channels = channelBreakdown();
  const recent = transactions.slice(0, 6);

  const stats = [
    { label: "Total Collected", value: formatNGN(m.collected), delta: "+12.4%", up: true, icon: Wallet, accent: "text-primary" },
    { label: "Outstanding", value: formatNGN(m.outstanding), delta: "-3.2%", up: false, icon: AlertTriangle, accent: "text-chart-4" },
    { label: "Pending Settlements", value: formatNGN(m.pending), delta: "+1.1%", up: true, icon: Clock, accent: "text-chart-3" },
    { label: "Active Students", value: m.studentsCount.toString(), delta: `${m.paidCount} fully paid`, up: true, icon: Users, accent: "text-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back, Bola 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's how Brighthill Academy is doing this term.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export</Button>
          <Link to="/students"><Button>Add Student <ArrowRight className="size-4 ml-1" /></Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="size-10 rounded-lg bg-accent flex items-center justify-center">
                  <s.icon className={`size-5 ${s.accent}`} />
                </div>
                <Badge variant={s.up ? "default" : "secondary"} className={s.up ? "bg-primary/10 text-primary hover:bg-primary/10" : ""}>
                  {s.up ? <ArrowUpRight className="size-3 mr-1" /> : <ArrowDownRight className="size-3 mr-1" />}
                  {s.delta}
                </Badge>
              </div>
              <div className="mt-4 text-2xl font-semibold tracking-tight">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Collections vs Expected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={trend} margin={{ left: -10, right: 10, top: 5, bottom: 0 }}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.55 0.18 155)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.55 0.18 155)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
                  <XAxis dataKey="month" stroke="oklch(0.5 0.03 257)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.5 0.03 257)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/1_000_000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                    formatter={(v: number) => formatNGN(v)}
                  />
                  <Area type="monotone" dataKey="expected" stroke="oklch(0.62 0.15 220)" fill="transparent" strokeDasharray="4 4" />
                  <Area type="monotone" dataKey="collected" stroke="oklch(0.55 0.18 155)" strokeWidth={2.5} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Channel Breakdown</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={channels} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>
                    {channels.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: number) => formatNGN(v)} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <Link to="/transactions" className="text-sm text-primary hover:underline">View all</Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Reference</th>
                  <th className="text-left font-medium px-6 py-3">Student</th>
                  <th className="text-left font-medium px-6 py-3">Channel</th>
                  <th className="text-right font-medium px-6 py-3">Amount</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
                  <th className="text-left font-medium px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((t) => (
                  <tr key={t.id} className="border-t hover:bg-muted/30">
                    <td className="px-6 py-3 font-mono text-xs">{t.reference.slice(0, 16)}…</td>
                    <td className="px-6 py-3">{t.studentName}</td>
                    <td className="px-6 py-3 capitalize text-muted-foreground">{t.channel.replace("_", " ")}</td>
                    <td className="px-6 py-3 text-right font-medium">{formatNGN(t.amount)}</td>
                    <td className="px-6 py-3"><StatusPill status={t.status} /></td>
                    <td className="px-6 py-3 text-muted-foreground">{new Date(t.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    successful: "bg-primary/10 text-primary",
    pending: "bg-chart-3/15 text-chart-3",
    failed: "bg-destructive/10 text-destructive",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${map[status] ?? "bg-muted"}`}>
    <span className="size-1.5 rounded-full bg-current" />{status}
  </span>;
}