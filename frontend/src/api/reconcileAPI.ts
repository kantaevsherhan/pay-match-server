import http from "../http";
import type { IAuditLog } from "../types/auditLog";
import { type IBankTransactionType } from "../types/statement";

class ReconcileAPI {
  async getAll() {
    const response = await http.get<IAuditLog[]>("/reconcile/all");
    return response.data;
  }

  async uploadStatement(file: File): Promise<IBankTransactionType> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await http.post<IBankTransactionType>(
      "/reconcile",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  }

  async confirm(logs: IAuditLog[]) {
    return await http.post("/reconcile/confirm", logs);
  }
}

export default new ReconcileAPI();
