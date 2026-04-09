export type InvoiceStatus = "PENDING" | "PAID" | "OVERDUE";

export interface IInvoice {
  id: string;
  client_id: string;
  amount: number;
  currency: string;
  due_date: string;
  status: InvoiceStatus;
  created_at: string;
}
