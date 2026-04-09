import { AuditAction } from "../../types/auditLog";

export class AuditLogInvoice {
  invoiceId!: string;
  amount!: number;
  currency!: string;
  due_date!: string;
}

export class AuditLog {
  tx_id!: string;
  action!: AuditAction;
  sender_name!: string;
  sender_iin!: string;

  invoices?: AuditLogInvoice[];
}
