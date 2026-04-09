import type { IAuditLog } from "./auditLog";
import { type IInvoice } from "./invoices";

export type Currency = "KZT" | "USD" | "EUR";

export interface IBankTransactionType {
  autoMatched: IBankTransactionCSV[];
  questionable: IBankTransactionCSV[];
  unmatched: IBankTransactionCSV[];
}

export interface IBankTransactionCSV {
  tx_id: string;
  date: string;
  amount: number;
  currency: Currency;
  sender_name: string;
  sender_iin: string;
  purpose_text: string;

  invoices?: IInvoice[];

  auditLog?: IAuditLog;
}
