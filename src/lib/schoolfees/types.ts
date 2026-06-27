export type FeeStatus = "paid" | "partial" | "outstanding" | "overdue";
export type TxStatus = "successful" | "pending" | "failed";
export type TxChannel = "virtual_account" | "payment_link" | "card" | "transfer";

export interface Student {
  id: string;
  name: string;
  admissionNo: string;
  className: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  virtualAccount: {
    number: string;
    bank: string;
    accountName: string;
  };
  feeTotal: number;
  feePaid: number;
  status: FeeStatus;
  avatar?: string;
}

export interface LedgerEntry {
  id: string;
  studentId: string;
  date: string;
  description: string;
  type: "charge" | "payment" | "discount" | "refund";
  amount: number;
  balance: number;
}

export interface Transaction {
  id: string;
  reference: string;
  studentId: string;
  studentName: string;
  amount: number;
  fee: number;
  channel: TxChannel;
  status: TxStatus;
  date: string;
}