import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Search } from "lucide-react";
import { transactions, formatNGN } from "@/lib/schoolfees/mock";

export const Route = createFileRoute("/_app/transactions")({
  head: () => ({ meta: [{ title: "Transactions — SchoolFees Gateway" }] }),
  component: TxPage,
});

const statusPill: Record<string, string> = {
  successful: "bg-primary/10 text-primary",
  pending: "bg-chart-3/15 text-chart-3",
  failed: "bg-destructive/10 text-destructive",
};

function TxPage() {
  const [q, setQ] = useState("");
  const [s, setS] = useState("all");
  const list = useMemo(() => transactions.filter((t) => {
    const mq = !q || t.studentName.toLowerCase().includes(q.toLowerCase()) || t.reference.toLowerCase().includes(q.toLowerCase());
    const ms = s === "all" || t.status === s;
    return mq && ms;
  }), [q, s]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
          <p className="text-sm text-muted-foreground mt-1">All payment attempts across every channel.</p>
        </div>
        <Button variant="outline"><Download className="size-4 mr-1" />Export CSV</Button>
      </div>

      <Card>
        <div className="p-4 border-b flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reference or student…" className="pl-9" />
          </div>
          <div className="flex gap-2">
            {["all","successful","pending","failed"].map((f) => (
              <Button key={f} size="sm" variant={s===f?"default":"outline"} onClick={()=>setS(f)} className="capitalize">{f}</Button>
            ))}
          </div>
        </div>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Reference</th>
                  <th className="text-left font-medium px-6 py-3">Student</th>
                  <th className="text-left font-medium px-6 py-3">Channel</th>
                  <th className="text-right font-medium px-6 py-3">Amount</th>
                  <th className="text-right font-medium px-6 py-3">Fee</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
                  <th className="text-left font-medium px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {list.map((t) => (
                  <tr key={t.id} className="border-t hover:bg-muted/30">
                    <td className="px-6 py-3 font-mono text-xs">{t.reference.slice(0,18)}…</td>
                    <td className="px-6 py-3">{t.studentName}</td>
                    <td className="px-6 py-3 capitalize text-muted-foreground">{t.channel.replace("_"," ")}</td>
                    <td className="px-6 py-3 text-right font-medium">{formatNGN(t.amount)}</td>
                    <td className="px-6 py-3 text-right text-muted-foreground">{formatNGN(t.fee)}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusPill[t.status]}`}>
                        <span className="size-1.5 rounded-full bg-current" />{t.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-muted-foreground whitespace-nowrap">{new Date(t.date).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3 border-t text-xs text-muted-foreground">Showing {list.length} of {transactions.length} transactions</div>
        </CardContent>
      </Card>
    </div>
  );
}