import { DynamicModule } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";
import { ClientsModule } from "src/clients/clients.module";
import { InvoicesModule } from "src/invoices/invoices.module";
import { ReconcileModule } from "src/reconcile/reconcile.module";

export const createRouterModule = (): DynamicModule => {
  return RouterModule.register([
    {
      path: "api",
      children: [
        {
          path: "reconcile",
          module: ReconcileModule,
        },
        {
          path: "clients",
          module: ClientsModule,
        },
        {
          path: "invoices",
          module: InvoicesModule,
        },
      ],
    },
  ]);
};
