import type { Student, Transaction, LedgerEntry, FeeStatus, TxStatus, TxChannel } from "./types";

const classes = ["JSS 1A", "JSS 1B", "JSS 2A", "JSS 3B", "SSS 1A", "SSS 2C", "SSS 3A", "Primary 5", "Primary 6"];
const banks = ["Wema Bank", "Providus Bank", "Sterling Bank"];
const firstNames = ["Adaeze","Tunde","Chioma","Emeka","Zainab","Yusuf","Ngozi","Bola","Ifeoma","Femi","Aisha","Kemi","Obinna","Funke","Segun","Hauwa","Ebuka","Tola","Amaka","Idris","Halima","Damilola","Chinedu","Folake","Bashir","Eniola","Maryam","Tobi","Uche","Nneka"];
const lastNames = ["Okafor","Adebayo","Eze","Mohammed","Okonkwo","Bello","Olawale","Ibrahim","Nwosu","Adeyemi","Yakubu","Onyeka","Abubakar","Adeleke","Obi","Lawal","Musa","Olamide"];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const r = rng(42);
const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];

function vaNumber() {
  let n = "9";
  for (let i = 0; i < 9; i++) n += Math.floor(r() * 10);
  return n;
}

export const students: Student[] = Array.from({ length: 36 }, (_, i) => {
  const name = `${pick(firstNames)} ${pick(lastNames)}`;
  const feeTotal = [350000, 420000, 500000, 275000, 600000][Math.floor(r() * 5)];
  const feePaid = Math.floor(feeTotal * (r() * 1.05));
  const clamped = Math.min(feePaid, feeTotal);
  let status: FeeStatus = "outstanding";
  if (clamped >= feeTotal) status = "paid";
  else if (clamped > feeTotal * 0.5) status = "partial";
  else if (r() > 0.7) status = "overdue";
  return {
    id: `STD-${String(1001 + i)}`,
    name,
    admissionNo: `BHS/${2024}/${100 + i}`,
    className: pick(classes),
    parentName: `${pick(firstNames)} ${name.split(" ")[1]}`,
    parentEmail: `${name.split(" ")[0].toLowerCase()}.parent@mail.com`,
    parentPhone: `+234 80${Math.floor(r() * 90000000 + 10000000)}`,
    virtualAccount: {
      number: vaNumber(),
      bank: pick(banks),
      accountName: `BRIGHTHILL/${name.toUpperCase()}`,
    },
    feeTotal,
    feePaid: clamped,
    status,
  };
});

const channels: TxChannel[] = ["virtual_account", "payment_link", "card", "transfer"];
const statuses: TxStatus[] = ["successful", "successful", "successful", "successful", "pending", "failed"];

export const transactions: Transaction[] = Array.from({ length: 120 }, (_, i) => {
  const s = students[Math.floor(r() * students.length)];
  const amount = [25000, 50000, 75000, 100000, 150000, 200000, 350000][Math.floor(r() * 7)];
  const daysAgo = Math.floor(r() * 60);
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return {
    id: `TX-${String(50000 + i)}`,
    reference: `SFG_${Date.now().toString(36)}${i}`.toUpperCase(),
    studentId: s.id,
    studentName: s.name,
    amount,
    fee: Math.round(amount * 0.005),
    channel: pick(channels),
    status: pick(statuses),
    date: d.toISOString(),
  };
}).sort((a, b) => +new Date(b.date) - +new Date(a.date));

export function ledgerForStudent(studentId: string): LedgerEntry[] {
  const s = students.find((x) => x.id === studentId);
  if (!s) return [];
  const entries: LedgerEntry[] = [];
  let bal = 0;
  entries.push({
    id: `L-1`, studentId, date: "2025-09-05", description: "Tuition — Term 1",
    type: "charge", amount: s.feeTotal * 0.6, balance: (bal += s.feeTotal * 0.6),
  });
  entries.push({
    id: `L-2`, studentId, date: "2025-09-06", description: "Books & Uniform",
    type: "charge", amount: s.feeTotal * 0.15, balance: (bal += s.feeTotal * 0.15),
  });
  entries.push({
    id: `L-3`, studentId, date: "2025-09-10", description: "Sibling Discount (5%)",
    type: "discount", amount: -s.feeTotal * 0.05, balance: (bal -= s.feeTotal * 0.05),
  });
  const payments = Math.max(1, Math.round(s.feePaid / 100000));
  for (let i = 0; i < payments; i++) {
    const amt = s.feePaid / payments;
    entries.push({
      id: `L-P${i}`, studentId, date: `2025-10-${String(5 + i * 3).padStart(2, "0")}`,
      description: `Payment via Virtual Account`, type: "payment",
      amount: -amt, balance: (bal -= amt),
    });
  }
  entries.push({
    id: `L-4`, studentId, date: "2025-11-02", description: "Tuition — Term 2",
    type: "charge", amount: s.feeTotal * 0.25, balance: (bal += s.feeTotal * 0.25),
  });
  return entries;
}

export function dashboardMetrics() {
  const collected = transactions.filter((t) => t.status === "successful").reduce((s, t) => s + t.amount, 0);
  const outstanding = students.reduce((s, x) => s + Math.max(0, x.feeTotal - x.feePaid), 0);
  const pending = transactions.filter((t) => t.status === "pending").reduce((s, t) => s + t.amount, 0);
  return {
    collected,
    outstanding,
    pending,
    studentsCount: students.length,
    paidCount: students.filter((s) => s.status === "paid").length,
    overdueCount: students.filter((s) => s.status === "overdue").length,
  };
}

export function collectionsByMonth() {
  const months = ["May","Jun","Jul","Aug","Sep","Oct","Nov"];
  return months.map((m, i) => ({
    month: m,
    collected: 1_200_000 + i * 850_000 + Math.floor(r() * 500_000),
    expected: 2_000_000 + i * 900_000,
  }));
}

export function channelBreakdown() {
  const map: Record<string, number> = {};
  transactions.filter((t) => t.status === "successful").forEach((t) => {
    map[t.channel] = (map[t.channel] || 0) + t.amount;
  });
  return Object.entries(map).map(([name, value]) => ({
    name: name.replace("_", " "),
    value,
  }));
}

export function formatNGN(n: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
}