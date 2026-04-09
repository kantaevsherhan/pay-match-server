import http from "../http";
import type { IInvoice } from "../types/invoices";

class InvoicesAPI {
  async getAllInvoices() {
    const response = await http.get<IInvoice[]>("/invoices/all");
    return response.data;
  }

  async getAllClientInvoices(iin: string) {
    const response = await http.get<IInvoice[]>("/invoices/client-invoices", {
      params: {
        iin,
      },
    });
    return response.data;
  }
}

export default new InvoicesAPI();
