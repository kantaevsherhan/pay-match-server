import { Module } from "@nestjs/common";

import { createRouterModule } from "./modules/router.module";
import { createDatabaseModule } from "./modules/database.module";

import { ReconcileModule } from "./reconcile/reconcile.module";
import { ClientsModule } from "./clients/clients.module";
import { InvoicesModule } from "./invoices/invoices.module";

@Module({
  imports: [
    createDatabaseModule(),
    createRouterModule(),

    ReconcileModule,
    ClientsModule,
    InvoicesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
