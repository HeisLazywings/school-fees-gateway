import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Copy, Mail, Phone, Send, Building2 } from "lucide-react";
import { students, ledgerForStudent, transactions, formatNGN } from "@/lib/schoolfees/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/students/$id")({
  head: ({ params }) => ({ meta: [{ title: `Student ${params.id} — SchoolFees Gateway` }] }),
  loader: ({ params }) => {
    const student = students.find((s) => s.id === params.id);
    if (!student) throw notFound();
    return student;
  },
  component: StudentDetail,
  notFoundComponent: () => <div className="p-8">Student not found.</div>,
});

function StudentDetail() {
  const student = Route.useLoaderData();
  const ledger = ledgerForStudent(student.id);
  const txs = transactions.filter((t) => t.studentId === student.id);
  const balance = Math.max(0, student.feeTotal - student.feePaid);
  const pct = Math.min(100, Math.round((student.feePaid / student.feeTotal) * 100));

  const copy = (v: string) => { navigator.clipboard.writeText(v); toast.success("Copied"); };

  return (
    <div className="space-y-6">
      <Link to="/students" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"><ArrowLeft className="size-4" />Back to students</Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-2xl bg-gradient-to-br from-primary to-chart-2 text-primary-foreground flex items-center justify-center text-xl font-semibold">
            {student.name.split(" ").map((n: string) => n[0]).join("").slice(0,2)}
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{student.name}</h1>
            <div className="text-sm text-muted-foreground mt-1">{student.admissionNo} · {student.className}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Mail className="size-4 mr-1" />Email Parent</Button>
          <Button><Send className="size-4 mr-1" />Send Payment Link</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Fee Summary</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-muted-foreground">Total Fees</div>
                <div className="text-xl font-semibold mt-1">{formatNGN(student.feeTotal)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Paid</div>
                <div className="text-xl font-semibold mt-1 text-primary">{formatNGN(student.feePaid)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Balance</div>
                <div className="text-xl font-semibold mt-1 text-chart-4">{formatNGN(balance)}</div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-2"><span>{pct}% collected</span><span>Term 2 due Jan 15</span></div>
              <Progress value={pct} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-sidebar text-sidebar-foreground border-sidebar">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-sidebar-foreground/60">Virtual Account</div>
              <Building2 className="size-4 text-sidebar-foreground/60" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-xs text-sidebar-foreground/60">Account Number</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-2xl font-semibold tracking-wider font-mono">{student.virtualAccount.number}</div>
                <Button size="icon" variant="ghost" className="size-7 text-sidebar-foreground hover:bg-sidebar-accent" onClick={() => copy(student.virtualAccount.number)}><Copy className="size-3.5" /></Button>
              </div>
            </div>
            <div>
              <div className="text-xs text-sidebar-foreground/60">Bank</div>
              <div className="text-sm mt-1">{student.virtualAccount.bank}</div>
            </div>
            <div>
              <div className="text-xs text-sidebar-foreground/60">Account Name</div>
              <div className="text-sm mt-1">{student.virtualAccount.accountName}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="ledger">
        <TabsList>
          <TabsTrigger value="ledger">Fee Ledger</TabsTrigger>
          <TabsTrigger value="transactions">Transactions ({txs.length})</TabsTrigger>
          <TabsTrigger value="parent">Parent Info</TabsTrigger>
        </TabsList>

        <TabsContent value="ledger">
          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="text-left font-medium px-6 py-3">Date</th>
                    <th className="text-left font-medium px-6 py-3">Description</th>
                    <th className="text-left font-medium px-6 py-3">Type</th>
                    <th className="text-right font-medium px-6 py-3">Amount</th>
                    <th className="text-right font-medium px-6 py-3">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.map((e) => (
                    <tr key={e.id} className="border-t">
                      <td className="px-6 py-3 text-muted-foreground">{e.date}</td>
                      <td className="px-6 py-3">{e.description}</td>
                      <td className="px-6 py-3"><Badge variant="outline" className="capitalize">{e.type}</Badge></td>
                      <td className={`px-6 py-3 text-right font-medium ${e.amount < 0 ? "text-primary" : ""}`}>
                        {e.amount < 0 ? "−" : ""}{formatNGN(Math.abs(e.amount))}
                      </td>
                      <td className="px-6 py-3 text-right text-muted-foreground">{formatNGN(e.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="text-left font-medium px-6 py-3">Reference</th>
                    <th className="text-left font-medium px-6 py-3">Channel</th>
                    <th className="text-right font-medium px-6 py-3">Amount</th>
                    <th className="text-left font-medium px-6 py-3">Status</th>
                    <th className="text-left font-medium px-6 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {txs.map((t) => (
                    <tr key={t.id} className="border-t">
                      <td className="px-6 py-3 font-mono text-xs">{t.reference.slice(0,18)}…</td>
                      <td className="px-6 py-3 capitalize text-muted-foreground">{t.channel.replace("_", " ")}</td>
                      <td className="px-6 py-3 text-right font-medium">{formatNGN(t.amount)}</td>
                      <td className="px-6 py-3 capitalize">{t.status}</td>
                      <td className="px-6 py-3 text-muted-foreground">{new Date(t.date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {txs.length === 0 && <tr><td colSpan={5} className="text-center py-10 text-muted-foreground">No transactions yet.</td></tr>}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="parent">
          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3"><Mail className="size-4 text-muted-foreground" /><span>{student.parentEmail}</span></div>
              <div className="flex items-center gap-3"><Phone className="size-4 text-muted-foreground" /><span>{student.parentPhone}</span></div>
              <div className="text-sm text-muted-foreground pt-2">Primary contact: {student.parentName}</div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}