import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  ShieldCheck,
  Zap,
  BarChart3,
  Wallet,
  LinkIcon,
  ArrowRight,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "SchoolFees Gateway — Automated School Payments",
      },
      {
        name: "description",
        content:
          "Modern school fee collection powered by virtual accounts, payment links and automated reconciliation.",
      },
      {
        property: "og:title",
        content: "SchoolFees Gateway",
      },
      {
        property: "og:description",
        content:
          "Modern payment infrastructure for African schools.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <header className="border-b bg-card/70 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="size-9 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="size-5 text-primary-foreground" />
            </div>

            <div className="font-semibold">
              SchoolFees{" "}
              <span className="text-muted-foreground font-normal">
                Gateway
              </span>
            </div>
          </div>


          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground"
            >
              Features
            </a>

            <a
              href="#how"
              className="text-muted-foreground hover:text-foreground"
            >
              How it works
            </a>

            <a
              href="#pricing"
              className="text-muted-foreground hover:text-foreground"
            >
              Pricing
            </a>
          </nav>


          <div className="flex items-center gap-2">
            <Link to="/dashboard">
              <Button variant="ghost">
                Sign in
              </Button>
            </Link>

            <Link to="/dashboard">
              <Button>
                Launch Demo
                <ArrowRight className="size-4 ml-1" />
              </Button>
            </Link>
          </div>

        </div>
      </header>



      {/* Hero */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.95_0.06_155),transparent_60%)]" />

        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 text-center">


          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            Built for Modern African Schools • Powered by Nomba
          </div>



          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-5xl mx-auto leading-tight">

            Modern School Fee Collection

            <span className="block text-primary">
              Powered by Virtual Accounts.
            </span>

          </h1>



          <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto leading-8">

            Eliminate manual payment reconciliation with dedicated virtual accounts
            for every student. Parents pay easily while your finance team tracks
            every payment in real time.

          </p>



          <div className="mt-10 flex items-center justify-center">

            <Link to="/dashboard">

              <Button
                size="lg"
                className="h-12 px-8"
              >

                Open Dashboard

                <ArrowRight className="ml-2 h-4 w-4" />

              </Button>

            </Link>

          </div>




          <div className="mt-16 mx-auto max-w-5xl rounded-2xl border bg-card shadow-2xl shadow-primary/10 overflow-hidden">

            <div className="h-10 border-b flex items-center gap-1.5 px-4 bg-muted/40">

              <span className="size-2.5 rounded-full bg-destructive/60" />
              <span className="size-2.5 rounded-full bg-chart-3/60" />
              <span className="size-2.5 rounded-full bg-primary/60" />

              <span className="ml-3 text-xs text-muted-foreground">
                app.schoolfees.gateway/dashboard
              </span>

            </div>



            <div className="grid md:grid-cols-3 gap-4 p-6 bg-gradient-to-br from-background to-muted/40">

              {[
                {
                  label: "Today's Collections",
                  v: "₦5,240,000",
                  c: "text-primary",
                },
                {
                  label: "Outstanding Fees",
                  v: "₦21,850,000",
                  c: "text-chart-4",
                },
                {
                  label: "Students Managed",
                  v: "1,432",
                  c: "text-foreground",
                },
              ].map((s) => (

                <div
                  key={s.label}
                  className="rounded-xl bg-card border p-5 text-left"
                >

                  <div className="text-xs text-muted-foreground">
                    {s.label}
                  </div>


                  <div
                    className={`mt-2 text-2xl font-semibold ${s.c}`}
                  >
                    {s.v}
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>
            {/* Features */}
      <section id="features" className="py-20 border-t bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-widest text-primary">
              School Payments Simplified
            </div>

            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">
              Everything Your Finance Office Needs.
            </h2>

            <p className="mt-4 text-muted-foreground">
              Purpose-built payment infrastructure for private schools using secure
              virtual accounts, payment links, and automated reconciliation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: Wallet,
                title: "Dedicated Virtual Accounts",
                body: "Every student receives a unique account number. Parents pay through any bank while payments automatically map to the right student.",
              },
              {
                icon: LinkIcon,
                title: "Smart Payment Links",
                body: "Create branded payment links and share them through SMS, WhatsApp, or email. Track every payment instantly.",
              },
              {
                icon: BarChart3,
                title: "Finance Analytics",
                body: "Monitor collections by class, term, payment channel, and student. Export accurate reports anytime.",
              },
              {
                icon: ShieldCheck,
                title: "Secure Payments",
                body: "Payments are processed securely through trusted financial infrastructure while keeping your school data protected.",
              },
              {
                icon: Zap,
                title: "Instant Reconciliation",
                body: "No more manual bank statement matching. Incoming payments automatically update student balances.",
              },
              {
                icon: GraduationCap,
                title: "Student Ledger",
                body: "Maintain complete payment history including fees, discounts, refunds, and outstanding balances.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border bg-background p-6 hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                <div className="size-10 rounded-lg bg-accent flex items-center justify-center text-accent-foreground">
                  <f.icon className="size-5" />
                </div>

                <h3 className="mt-4 font-semibold">
                  {f.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* How it works */}
      <section id="how" className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">
            Three steps to automated fee collection.
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              [
                "01",
                "Create Student Profile",
                "Add student information and assign fees. A dedicated payment identity is generated automatically.",
              ],
              [
                "02",
                "Share Payment Options",
                "Parents receive payment instructions through virtual accounts or payment links.",
              ],
              [
                "03",
                "Automatic Reconciliation",
                "Payments are matched instantly and your dashboard updates in real time.",
              ],
            ].map(([n, t, b]) => (
              <div
                key={n}
                className="rounded-2xl border bg-card p-8"
              >
                <div className="text-5xl font-semibold text-primary/30">
                  {n}
                </div>

                <div className="mt-4 font-semibold text-lg">
                  {t}
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {b}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* Pricing */}
      <section id="pricing" className="py-20 border-t bg-card">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">
            Flexible Pricing for Every School.
          </h2>

          <p className="text-center text-muted-foreground mt-3">
            Affordable transaction-based pricing with plans for growing institutions.
          </p>


          <div className="grid md:grid-cols-2 gap-6 mt-12">

            {[
              {
                name: "Starter",
                price: "0.5%",
                desc: "Per successful transaction.",
                features: [
                  "Unlimited students",
                  "Virtual accounts",
                  "Payment links",
                  "Collection dashboard",
                ],
              },

              {
                name: "Scale",
                price: "Custom",
                desc: "For school groups and multi-campus institutions.",
                featured: true,
                features: [
                  "Everything in Starter",
                  "Multi-campus support",
                  "Advanced reporting",
                  "Dedicated support",
                ],
              },

            ].map((p) => (

              <div
                key={p.name}
                className={`rounded-2xl border p-8 ${
                  p.featured
                    ? "bg-sidebar text-sidebar-foreground border-sidebar"
                    : "bg-background"
                }`}
              >

                <div className="text-sm font-medium">
                  {p.name}
                </div>

                <div className="mt-4 text-4xl font-semibold">
                  {p.price}
                </div>

                <p
                  className={`mt-2 text-sm ${
                    p.featured
                      ? "text-sidebar-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  {p.desc}
                </p>


                <ul className="mt-6 space-y-2 text-sm">

                  {p.features.map((f) => (

                    <li
                      key={f}
                      className="flex items-center gap-2"
                    >
                      <Check className="size-4 text-primary" />
                      {f}
                    </li>

                  ))}

                </ul>


                <Link
                  to="/dashboard"
                  className="block mt-8"
                >
                  <Button
                    variant={
                      p.featured
                        ? "secondary"
                        : "default"
                    }
                    className="w-full"
                  >
                    Launch Demo
                  </Button>
                </Link>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* Footer */}
      <footer className="border-t py-10 text-sm text-muted-foreground">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <div>
            © 2026 SchoolFees Gateway • Built for the Nomba API Hackathon.
          </div>


          <div className="flex gap-6">

            <a
              href="#"
              className="hover:text-foreground"
            >
              Privacy
            </a>

            <a
              href="#"
              className="hover:text-foreground"
            >
              Terms
            </a>

            <a
              href="#"
              className="hover:text-foreground"
            >
              Contact
            </a>

          </div>

        </div>

      </footer>

    </div>
  );
}