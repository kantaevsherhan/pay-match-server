export type AuditAction = "TRANSFERRED" | "DIVIDED" | "ADVANCE";

export interface IAuditLogInvoice {
  invoiceId: string;
  amount: number;
  currency: string;
  due_date: string;
}

export interface IAuditLog {
  id?: number;
  tx_id: string;
  action: AuditAction;
  sender_name: string;
  sender_iin: string;
  created_at?: string;

  invoices?: IAuditLogInvoice[];
}
