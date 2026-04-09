import { IInvoice } from "./invoice";

export type Currency = "KZT" | "USD" | "EUR";

export interface BankTransactionCSV {
  tx_id: string;
  date: string;
  amount: number;
  currency: Currency;
  sender_name: string;
  sender_iin: string;
  purpose_text: string;

  invoices?: IInvoice[];
}
