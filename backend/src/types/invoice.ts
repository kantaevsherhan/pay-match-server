export type InvoiceStatus = "PENDING" | "PAID" | "OVERDUE";

export interface IInvoice {
  id: string;
  client_id: string;
  amount: number;
  currency: string;
  due_date: string; // ISO: YYYY-MM-DD
  status: InvoiceStatus;
  created_at: string; // ISO datetime (from DB)
}
