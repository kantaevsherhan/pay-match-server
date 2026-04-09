import { Controller, Get, Query } from "@nestjs/common";

import { InvoicesService } from "./invoices.service";

@Controller()
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get("all")
  async getAllInvoices() {
    return await this.invoicesService.getAllInvoices();
  }

  @Get("client-invoices")
  async getAllClientInvoices(@Query("iin") iin: string) {
    return await this.invoicesService.getAllClientInvoices(iin);
  }
}
