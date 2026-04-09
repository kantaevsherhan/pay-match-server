import { Module } from "@nestjs/common";
import { ReconcileController } from "./reconcile.controller";
import { ReconcileService } from "./reconcile.service";
import { SequelizeModule } from "@nestjs/sequelize";

import { AuditLog } from "./models/audit-log.model";
import { Invoice } from "../invoices/models/invoice.model";
import { Client } from "../clients/models/client.model";
import { AuditLogInvoice } from "./models/audit-log-invoice.model";

@Module({
  imports: [
    SequelizeModule.forFeature([AuditLog, AuditLogInvoice, Invoice, Client]),
  ],
  controllers: [ReconcileController],
  providers: [ReconcileService],
})
export class ReconcileModule {}
