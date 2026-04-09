import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useQuery } from "@tanstack/react-query";

import clientsAPI from "../api/clientsAPI";
import { Loading } from "./Loading";

export function ClientsPanel() {
  const clientQuery = useQuery({
    queryKey: ["clients"],
    queryFn: () => clientsAPI.getAllClients(),
  });

  if (clientQuery.isLoading) {
    return <Loading />;
  }

  return (
    <div className="b:1px|solid|#e5e7eb p:16px r:6px">
      <DataTable
        value={clientQuery.data}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="id"
          header="Айди"
        ></Column>
        <Column
          field="name"
          header="Имя"
        ></Column>
        <Column
          field="iin"
          header="IIN"
        ></Column>
        <Column
          field="bin"
          header="BIN"
        ></Column>
        <Column
          field="created_at"
          header="Создан"
          body={(row) => new Date(row.created_at).toLocaleString()}
        />
      </DataTable>
    </div>
  );
}
