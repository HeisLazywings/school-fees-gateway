import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter } from "lucide-react";
import { students, formatNGN } from "@/lib/schoolfees/mock";

export const Route = createFileRoute("/_app/students")({
  head: () => ({ meta: [{ title: "Students — SchoolFees Gateway" }] }),
  component: StudentsPage,
});

const statusStyles: Record<string, string> = {
  paid: "bg-primary/10 text-primary",
  partial: "bg-chart-3/15 text-chart-3",
  outstanding: "bg-muted text-muted-foreground",
  overdue: "bg-destructive/10 text-destructive",
};

function StudentsPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const list = useMemo(() => {
    return students.filter((s) => {
      const matchQ = !q || s.name.toLowerCase().includes(q.toLowerCase()) || s.admissionNo.toLowerCase().includes(q.toLowerCase());
      const matchF = filter === "all" || s.status === filter;
      return matchQ && matchF;
    });
  }, [q, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Students</h1>
          <p className="text-sm text-muted-foreground mt-1">{students.length} enrolled · {students.filter(s=>s.status==="paid").length} fully paid</p>
        </div>
        <Button><Plus className="size-4 mr-1" /> Add Student</Button>
      </div>

      <Card>
        <div className="p-4 flex flex-wrap items-center gap-3 border-b">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or admission no…" className="pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["all", "paid", "partial", "outstanding", "overdue"].map((f) => (
              <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className="capitalize">
                {f}
              </Button>
            ))}
          </div>
          <Button variant="outline" size="sm"><Filter className="size-4 mr-1" />More</Button>
        </div>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Student</th>
                  <th className="text-left font-medium px-6 py-3">Class</th>
                  <th className="text-left font-medium px-6 py-3">Parent</th>
                  <th className="text-right font-medium px-6 py-3">Fee Total</th>
                  <th className="text-right font-medium px-6 py-3">Balance</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id} className="border-t hover:bg-muted/30">
                    <td className="px-6 py-3">
                      <Link to="/students/$id" params={{ id: s.id }} className="flex items-center gap-3 group">
                        <div className="size-9 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-semibold">
                          {s.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                        </div>
                        <div>
                          <div className="font-medium group-hover:text-primary">{s.name}</div>
                          <div className="text-xs text-muted-foreground">{s.admissionNo}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-3">{s.className}</td>
                    <td className="px-6 py-3">
                      <div>{s.parentName}</div>
                      <div className="text-xs text-muted-foreground">{s.parentEmail}</div>
                    </td>
                    <td className="px-6 py-3 text-right">{formatNGN(s.feeTotal)}</td>
                    <td className="px-6 py-3 text-right font-medium">{formatNGN(Math.max(0, s.feeTotal - s.feePaid))}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[s.status]}`}>
                        <span className="size-1.5 rounded-full bg-current" />{s.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {list.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-12 text-muted-foreground">No students found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}