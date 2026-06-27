import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { transactions, formatNGN } from "@/lib/schoolfees/mock";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_app/payments")({
  head: () => ({ meta: [{ title: "Payment History — SchoolFees Gateway" }] }),
  component: PaymentsPage,
});

function PaymentsPage() {
  const successful = transactions.filter((t) => t.status === "successful");
  const grouped: Record<string, typeof successful> = {};
  for (const t of successful) {
    const day = new Date(t.date).toDateString();
    (grouped[day] ||= []).push(t);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Payment History</h1>
        <p className="text-sm text-muted-foreground mt-1">All successful settlements, grouped by day.</p>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped).slice(0, 12).map(([day, list]) => {
          const total = list.reduce((s, t) => s + t.amount, 0);
          return (
            <Card key={day}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">{day}</CardTitle>
                <div className="text-sm text-muted-foreground">{list.length} payments · <span className="font-semibold text-foreground">{formatNGN(total)}</span></div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {list.map((t) => (
                    <div key={t.id} className="px-6 py-3 flex items-center justify-between hover:bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-primary/10 text-primary flex items-center justify-center"><CheckCircle2 className="size-4" /></div>
                        <div>
                          <div className="font-medium text-sm">{t.studentName}</div>
                          <div className="text-xs text-muted-foreground capitalize">{t.channel.replace("_"," ")} · {t.reference.slice(0,14)}…</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{formatNGN(t.amount)}</div>
                        <div className="text-xs text-muted-foreground">{new Date(t.date).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}