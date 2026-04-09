import { Table, Column, Model, DataType, HasMany } from "sequelize-typescript";
import { AuditLogInvoice } from "./audit-log-invoice.model";

export enum AuditAction {
  TRANSFERRED = "TRANSFERRED",
  DIVIDED = "DIVIDED",
  ADVANCE = "ADVANCE",
}

export interface IAuditLogCreationAttributes {
  tx_id: string;
  action: AuditAction;
  sender_name: string;
  sender_iin: string;
}

@Table({
  tableName: "audit_log",
  timestamps: false,
})
export class AuditLog extends Model<AuditLog, IAuditLogCreationAttributes> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  id!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  tx_id!: string;

  @Column({
    type: DataType.ENUM(...Object.values(AuditAction)),
    allowNull: false,
  })
  action!: AuditAction;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  sender_name!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  sender_iin!: string;

  @Column({
    type: DataType.TEXT,
  })
  created_at!: string;

  @HasMany(() => AuditLogInvoice)
  invoices!: AuditLogInvoice[];
}
