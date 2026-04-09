import {
  Table,
  Column,
  Model,
  PrimaryKey,
  DataType,
  AllowNull,
  ForeignKey,
  Default,
  BelongsTo,
} from "sequelize-typescript";

import { Client } from "../../clients/models/client.model";
import { IInvoice } from "../../types/invoice";

@Table({
  tableName: "invoices",
  timestamps: false,
})
export class Invoice extends Model<IInvoice> {
  @PrimaryKey
  @Column(DataType.TEXT)
  id!: string;

  @AllowNull(false)
  @ForeignKey(() => Client)
  @Column(DataType.TEXT)
  client_id!: string;

  @BelongsTo(() => Client)
  client!: Client;

  @AllowNull(false)
  @Column(DataType.FLOAT)
  amount!: number;

  @AllowNull(false)
  @Column(DataType.TEXT)
  currency!: string;

  @AllowNull(false)
  @Column(DataType.DATEONLY)
  due_date!: string; // YYYY-MM-DD

  @AllowNull(false)
  @Column(DataType.ENUM("PENDING", "PAID", "OVERDUE"))
  status!: "PENDING" | "PAID" | "OVERDUE";

  @Default(DataType.NOW)
  @Column(DataType.DATE)
  created_at!: string;
}
