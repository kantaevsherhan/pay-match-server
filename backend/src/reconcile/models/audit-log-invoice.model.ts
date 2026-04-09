import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { AuditLog } from "./audit-log.model";

export interface IAuditLogInvoiceCreationAttributes {
  audit_log_id: number;
  invoice_id: string;
  amount: number;
  currency: string;
  due_date: string;
}

@Table({
  tableName: "audit_log_invoices",
  timestamps: false,
})
export class AuditLogInvoice extends Model<
  AuditLogInvoice,
  IAuditLogInvoiceCreationAttributes
> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  id!: number;

  @ForeignKey(() => AuditLog)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  audit_log_id!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  invoice_id!: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  amount!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  currency!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  due_date!: string;

  @BelongsTo(() => AuditLog, {
    onDelete: "CASCADE",
  })
  auditLog!: AuditLog;
}
