import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import { Invoice } from "./models/invoice.model";
import { Client } from "../clients/models/client.model";

@Injectable()
export class InvoicesService {
  constructor(
    @InjectModel(Invoice)
    private readonly invoiceModel: typeof Invoice,

    @InjectModel(Client)
    private readonly clientModel: typeof Client,
  ) {}

  async getAllInvoices(): Promise<Invoice[]> {
    return await this.invoiceModel.findAll();
  }

  async getAllClientInvoices(iin: string) {
    const client = await this.clientModel.findOne({
      where: {
        iin,
      },
      include: [
        {
          model: Invoice,
          as: "invoices",
        },
      ],
    });

    return client?.invoices;
  }
}
