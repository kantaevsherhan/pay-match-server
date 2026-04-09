import {
  Table,
  Column,
  Model,
  PrimaryKey,
  DataType,
  Default,
  AllowNull,
  HasMany,
} from "sequelize-typescript";
import { Invoice } from "src/invoices/models/invoice.model";

@Table({
  tableName: "clients",
  timestamps: false,
})
export class Client extends Model<Client> {
  @PrimaryKey
  @Column(DataType.TEXT)
  id!: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  name!: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  iin!: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  bin!: string;

  @Default(DataType.NOW)
  @Column(DataType.DATE)
  created_at!: Date;

  @HasMany(() => Invoice, { foreignKey: "client_id", as: "invoices" })
  invoices?: Invoice[];
}
