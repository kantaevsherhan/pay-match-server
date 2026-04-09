import { join } from "path";
import { DynamicModule } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";

import { Client } from "../clients/models/client.model";
import { AuditLog } from "../reconcile/models/audit-log.model";
import { Invoice } from "../invoices/models/invoice.model";
import { AuditLogInvoice } from "../reconcile/models/audit-log-invoice.model";

export const createDatabaseModule = (): DynamicModule => {
  return SequelizeModule.forRoot({
    dialect: "sqlite",
    storage: join(process.cwd(), "database/db.sqlite3"),
    autoLoadModels: true,
    synchronize: true,
    logging: false,

    models: [Client, Invoice, AuditLog, AuditLogInvoice],
  });
};
