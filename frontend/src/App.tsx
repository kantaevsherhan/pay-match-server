import { useMemo, useRef, useState, type JSX } from "react";
import { Button } from "primereact/button";
import { SelectButton } from "primereact/selectbutton";
import { useQuery } from "@tanstack/react-query";

import { ExtractsPanel } from "./components/ExtractsPanel";
import { ClientsPanel } from "./components/ClientsPanel";
import reconcileAPI from "./api/reconcileAPI";
import { clearData, setData } from "./store/slices/statementSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import type { IAuditLog } from "./types/auditLog";
import { InvoicesPanel } from "./components/InvoicesPanel";
import { AuditLogPanel } from "./components/AuditLogPanel";

interface Item {
  name: string;
  value: number;
  tabComponent?: JSX.Element;
}

enum Tabs {
  STATEMENTS = 1,
  CLIENTS = 2,
  ACTIONS_ARCHIVE = 3,
  EXTRACTS = 4,
}

export function App() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const statements = useAppSelector((state) => state.statements);

  const items: Item[] = [
    {
      name: "Выписки",
      value: Tabs.STATEMENTS,
      tabComponent: <ExtractsPanel />,
    },
    { name: "Клиенты", value: Tabs.CLIENTS, tabComponent: <ClientsPanel /> },
    { name: "Выписки", value: Tabs.EXTRACTS, tabComponent: <InvoicesPanel /> },
    {
      name: "Архив действий",
      value: Tabs.ACTIONS_ARCHIVE,
      tabComponent: <AuditLogPanel />,
    },
  ];
  const [value, setValue] = useState<Tabs>(Tabs.STATEMENTS);
  const statementCount = useMemo(() => {
    return [
      ...statements.autoMatched,
      ...statements.questionable,
      ...statements.unmatched,
    ].length;
  }, [statements.autoMatched, statements.questionable, statements.unmatched]);
  const uncheckStatementCount = useMemo(() => {
    return [
      ...statements.autoMatched,
      ...statements.questionable,
      ...statements.unmatched,
    ].filter((s) => s.auditLog === undefined).length;
  }, [statements.autoMatched, statements.questionable, statements.unmatched]);

  const uploadButtonOnClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const fileUploadQuery = useQuery({
    queryKey: ["fileUpload"],
    queryFn: async () =>
      reconcileAPI.uploadStatement(fileInputRef.current!.files![0]),
    enabled: false,
    retry: false,
  });

  const sendQuery = useQuery({
    queryKey: ["send-query"],
    queryFn: () =>
      reconcileAPI.confirm(
        [
          ...statements.autoMatched,
          ...statements.questionable,
          ...statements.unmatched,
        ].map((s) => s.auditLog as IAuditLog),
      ),
    enabled: false,
    retry: false,
  });

  const fileInputOnChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const { data, isError } = await fileUploadQuery.refetch();

      if (!isError && data) {
        dispatch(setData(data));
        console.log(data);
      }
    }
  };

  return (
    <div className="container py:50px">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={fileInputOnChange}
      />

      <div className="flex jc:space-between ai:center mb:20px">
        <h1>Сверка платежей с банковской выпиской</h1>

        <div className="flex ai:center gap-x:16px">
          <Button
            icon="pi pi-upload"
            label="Загрузить выписку"
            onClick={uploadButtonOnClick}
            loading={fileUploadQuery.isLoading}
          />
          {statementCount !== 0 && (
            <Button
              icon="pi pi-send"
              label="Отправить выписки"
              disabled={
                statementCount - uncheckStatementCount !== statementCount
              }
              loading={sendQuery.isLoading}
              onClick={async () => {
                await sendQuery.refetch();
                dispatch(clearData());
                setValue(Tabs.ACTIONS_ARCHIVE);
              }}
            />
          )}
        </div>
      </div>

      <div className="mb:30px flex ai:center gap-x:16px">
        <span className="f:18px f:#6b7280">Вкладки:</span>

        <SelectButton
          value={value}
          onChange={(e) => {
            if (e.value === null) {
              setValue(value);
            } else {
              setValue(e.value);
            }
          }}
          optionLabel="name"
          options={items}
        />
      </div>

      <div className="panels">
        {items.find((item) => item.value === value)?.tabComponent}
      </div>
    </div>
  );
}
