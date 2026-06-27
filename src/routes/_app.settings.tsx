import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import type { ReactNode } from "react";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — SchoolFees Gateway" }] }),
  component: SettingsPage,
});

const schema = z.object({
  schoolName: z.string().min(2, "Name too short"),
  email: z.string().email(),
  phone: z.string().min(7),
  settlementBank: z.string().min(2),
  settlementAccount: z.string().regex(/^\d{10}$/, "Must be 10 digits"),
});
type FormData = z.infer<typeof schema>;

function SettingsPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      schoolName: "Brighthill Academy",
      email: "bursar@brighthill.edu.ng",
      phone: "+234 802 000 0000",
      settlementBank: "GTBank",
      settlementAccount: "0123456789",
    },
  });

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your school's profile, settlement and notifications.</p>
      </div>

      <Card>
        <CardHeader><CardTitle>School Profile</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit((d) => { console.log(d); toast.success("Settings saved"); })} className="space-y-4">
            <Field label="School Name" error={errors.schoolName?.message}>
              <Input {...register("schoolName")} />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" error={errors.email?.message}><Input {...register("email")} /></Field>
              <Field label="Phone" error={errors.phone?.message}><Input {...register("phone")} /></Field>
            </div>
            <Field label="Settlement Bank" error={errors.settlementBank?.message}><Input {...register("settlementBank")} /></Field>
            <Field label="Settlement Account (10 digits)" error={errors.settlementAccount?.message}>
              <Input {...register("settlementAccount")} />
            </Field>
            <div className="flex justify-end pt-2"><Button type="submit">Save changes</Button></div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Toggle label="Email on successful payment" desc="Receive an email when a parent pays." defaultChecked />
          <Toggle label="SMS reminders to parents" desc="Auto-remind parents 3 days before due date." />
          <Toggle label="Weekly bursar digest" desc="Summary of collections every Monday." defaultChecked />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-destructive">Danger Zone</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Deactivate workspace</div>
              <div className="text-sm text-muted-foreground">All student accounts will be frozen.</div>
            </div>
            <Button variant="destructive">Deactivate</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Toggle({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}