import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useQuery } from "@tanstack/react-query";

import { Loading } from "./Loading";
import reconcileAPI from "../api/reconcileAPI";

export function AuditLogPanel() {
  const logQuery = useQuery({
    queryKey: ["audit-log"],
    queryFn: () => reconcileAPI.getAll(),
  });

  if (logQuery.isLoading) {
    return <Loading />;
  }

  return (
    <div className="b:1px|solid|#e5e7eb p:16px r:6px">
      <DataTable
        value={logQuery.data}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="id"
          header="Айди"
        />

        <Column
          field="tx_id"
          header="Tx ID"
        />

        <Column
          field="action"
          header="Действие"
        />

        <Column
          field="sender_name"
          header="Отправитель"
        />

        <Column
          field="sender_iin"
          header="ИИН"
        />

        <Column
          field="action"
          header="Действие"
          body={(row) => {
            const map = {
              TRANSFERRED: "🔄 Перевод",
              DIVIDED: "➗ Разделение",
              ADVANCE: "💰 Аванс",
            };
            return map[row.action as keyof typeof map];
          }}
        />

        <Column
          header="Инвойсы"
          body={(row) => {
            if (!row.invoices?.length) return "-";

            return (
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {row.invoices.map((inv: any) => (
                  <li key={inv.invoiceId}>
                    {inv.invoiceId} —{" "}
                    {new Intl.NumberFormat("ru-RU", {
                      style: "currency",
                      currency: inv.currency,
                    }).format(inv.amount)}{" "}
                    (до {new Date(inv.due_date).toLocaleDateString()})
                  </li>
                ))}
              </ul>
            );
          }}
        />
      </DataTable>
    </div>
  );
}
