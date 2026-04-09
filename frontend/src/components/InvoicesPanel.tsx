import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useQuery } from "@tanstack/react-query";

import { Loading } from "./Loading";
import invoicesAPI from "../api/invoicesAPI";
import type { IInvoice } from "../types/invoices";

export function InvoicesPanel() {
  const invoicesQuery = useQuery({
    queryKey: ["invoices"],
    queryFn: () => invoicesAPI.getAllInvoices(),
  });

  if (invoicesQuery.isLoading) {
    return <Loading />;
  }

  return (
    <div className="b:1px|solid|#e5e7eb p:16px r:6px">
      <DataTable
        value={invoicesQuery.data}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="id"
          header="Айди"
        />

        <Column
          field="client_id"
          header="Клиент"
        />

        <Column
          field="amount"
          header="Сумма"
          body={(row: IInvoice) => `${row.amount} ${row.currency}`}
        />

        <Column
          field="currency"
          header="Валюта"
        />

        <Column
          field="due_date"
          header="Срок оплаты"
          body={(row: IInvoice) => new Date(row.due_date).toLocaleDateString()}
        />

        <Column
          field="status"
          header="Статус"
          body={(row: IInvoice) => {
            const map = {
              PENDING: "⏳ Ожидает",
              PAID: "✅ Оплачен",
              CANCELLED: "❌ Отменён",
              OVERDUE: "⚠️ Просрочен",
            };
            return map[row.status];
          }}
        />

        <Column
          field="created_at"
          header="Создан"
          body={(row: IInvoice) => new Date(row.created_at).toLocaleString()}
        />
      </DataTable>
    </div>
  );
}
