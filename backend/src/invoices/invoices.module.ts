import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";

import { InvoicesController } from "./invoices.controller";
import { InvoicesService } from "./invoices.service";

import { Invoice } from "./models/invoice.model";
import { Client } from "src/clients/models/client.model";

@Module({
  imports: [SequelizeModule.forFeature([Invoice, Client])],
  controllers: [InvoicesController],
  providers: [InvoicesService],
})
export class InvoicesModule {}
