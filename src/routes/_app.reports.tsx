import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";
import { collectionsByMonth, channelBreakdown, students, formatNGN } from "@/lib/schoolfees/mock";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports & Analytics — SchoolFees Gateway" }] }),
  component: ReportsPage,
});

const COLORS = ["oklch(0.55 0.18 155)","oklch(0.62 0.15 220)","oklch(0.7 0.17 65)","oklch(0.6 0.2 25)"];

function ReportsPage() {
  const trend = collectionsByMonth();
  const channels = channelBreakdown();

  const byClass: Record<string, { paid: number; outstanding: number }> = {};
  students.forEach((s) => {
    const c = byClass[s.className] ||= { paid: 0, outstanding: 0 };
    c.paid += s.feePaid;
    c.outstanding += Math.max(0, s.feeTotal - s.feePaid);
  });
  const classData = Object.entries(byClass).map(([name, v]) => ({ name, ...v }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reports & Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Bursar-grade insights across the academic year.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Monthly Collections</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v)=>`${(v/1_000_000).toFixed(1)}M`} />
                  <Tooltip formatter={(v: number) => formatNGN(v)} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Line type="monotone" dataKey="collected" stroke="oklch(0.55 0.18 155)" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="expected" stroke="oklch(0.62 0.15 220)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Payment Channels</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={channels} dataKey="value" nameKey="name" outerRadius={95}>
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
        <CardHeader><CardTitle>Collections by Class</CardTitle></CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer>
              <BarChart data={classData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v)=>`${(v/1_000_000).toFixed(1)}M`} />
                <Tooltip formatter={(v: number) => formatNGN(v)} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="paid" stackId="a" fill="oklch(0.55 0.18 155)" />
                <Bar dataKey="outstanding" stackId="a" fill="oklch(0.85 0.04 60)" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}