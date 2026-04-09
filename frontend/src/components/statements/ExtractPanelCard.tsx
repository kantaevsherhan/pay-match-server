import { Button } from "primereact/button";
import type { MenuItem } from "primereact/menuitem";
import { Menu } from "primereact/menu";
import { useRef, useState } from "react";
import { Dropdown } from "primereact/dropdown";
import { useQuery } from "@tanstack/react-query";
import { Dialog } from "primereact/dialog";
import { MultiSelect } from "primereact/multiselect";
import { Tag } from "primereact/tag";

import { type IBankTransactionCSV } from "../../types/statement";
import { useAppDispatch } from "../../store/hooks";
import { createAuditLog } from "../../store/slices/statementSlice";
import invoicesAPI from "../../api/invoicesAPI";
import type { IInvoice } from "../../types/invoices";

export interface ExtractPanelCardProps {
  statement: IBankTransactionCSV;
}

export function ExtractPanelCard({ statement }: ExtractPanelCardProps) {
  const menuRef = useRef<Menu>(null);

  const dispatch = useAppDispatch();

  const [splitPaymentModelValues, setSplitPaymentModelValues] = useState<
    IInvoice[]
  >([]);

  const [splitPaymentModelVisible, setSplitPaymentModelVisible] =
    useState(false);

  const [assignPaymentModelValue, setAssignPaymentModelValue] =
    useState<IInvoice | null>(null);

  const [assignPaymentModelVisible, setAssignPaymentModelVisible] =
    useState(false);

  const allClientInvoicesQuery = useQuery({
    queryKey: ["all-client-invoices", statement.sender_iin],
    queryFn: async () => {
      const data = await invoicesAPI.getAllClientInvoices(statement.sender_iin);
      data.forEach((item: any) => {
        item.label = `Платеж на сумму ${item.amount} ${item.currency}`;
      });
      return data;
    },
    enabled: false,
    retry: false,
  });

  const items: MenuItem[] = [
    {
      label: "Назначить платёж",
      icon: "pi pi-plus",
      command: async () => {
        const { isError } = await allClientInvoicesQuery.refetch();

        if (!isError) {
          setAssignPaymentModelVisible(true);
        }
      },
    },
    {
      label: "Разделить платёж",
      icon: "pi pi-arrow-up-right-and-arrow-down-left-from-center",
      command: async () => {
        const { isError } = await allClientInvoicesQuery.refetch();

        if (!isError) {
          setSplitPaymentModelVisible(true);
        }
      },
    },
    {
      label: "Отметить как аванс",
      icon: "pi pi-gift",
      command: () => {
        dispatch(
          createAuditLog({
            tx_id: statement.tx_id,
            action: "ADVANCE",
            sender_name: statement.sender_name,
            sender_iin: statement.sender_iin,
          }),
        );
      },
    },
  ];

  const assignPaymentModelFooter = (
    <div>
      <Button
        label="Ok"
        icon="pi pi-check"
        onClick={() => {
          dispatch(
            createAuditLog({
              tx_id: statement.tx_id,
              action: "TRANSFERRED",
              sender_name: statement.sender_name,
              sender_iin: statement.sender_iin,
              invoices: [
                {
                  invoiceId: (assignPaymentModelValue as IInvoice).id,
                  amount: (assignPaymentModelValue as IInvoice).amount,
                  currency: (assignPaymentModelValue as IInvoice).currency,
                  due_date: (assignPaymentModelValue as IInvoice).due_date,
                },
              ],
            }),
          );
          setAssignPaymentModelVisible(false);
        }}
        autoFocus
      />
    </div>
  );

  const splitPaymentModelFooter = (
    <div>
      <Button
        label="Ok"
        icon="pi pi-check"
        onClick={() => {
          dispatch(
            createAuditLog({
              tx_id: statement.tx_id,
              action: "DIVIDED",
              sender_name: statement.sender_name,
              sender_iin: statement.sender_iin,
              invoices: splitPaymentModelValues.map((value) => {
                return {
                  invoiceId: (value as IInvoice).id,
                  amount: (value as IInvoice).amount,
                  currency: (value as IInvoice).currency,
                  due_date: (value as IInvoice).due_date,
                };
              }),
            }),
          );
          setSplitPaymentModelVisible(false);
        }}
        autoFocus
      />
    </div>
  );

  return (
    <div
      className={
        "p:10px r:4px b:1px|solid|" +
        (statement.auditLog ? "#e5e7eb" : "#ff6259")
      }
    >
      <Menu
        ref={menuRef}
        model={items}
        popup
        id={`extract_panel_card_popup_menu_${statement.tx_id}`}
      />

      <Dialog
        visible={assignPaymentModelVisible}
        modal
        header="Назначить платёж"
        footer={assignPaymentModelFooter}
        style={{ width: "30rem" }}
        onHide={() => {
          if (!assignPaymentModelVisible) return;
          setAssignPaymentModelVisible(false);
        }}
      >
        <div className="flex flex:col">
          <Dropdown
            value={assignPaymentModelValue}
            onChange={(e) => setAssignPaymentModelValue(e.value)}
            options={allClientInvoicesQuery.data}
            optionLabel="label"
            placeholder="Выберите платеж..."
          />
        </div>
      </Dialog>

      <Dialog
        visible={splitPaymentModelVisible}
        modal
        header="Разделить платёж"
        footer={splitPaymentModelFooter}
        style={{ width: "30rem" }}
        onHide={() => {
          if (!splitPaymentModelVisible) return;
          setSplitPaymentModelVisible(false);
        }}
      >
        <div className="flex flex:col">
          <MultiSelect
            value={splitPaymentModelValues}
            onChange={(e) => setSplitPaymentModelValues(e.value)}
            options={allClientInvoicesQuery.data}
            optionLabel="label"
            placeholder="Выберите платеж..."
          />
        </div>
      </Dialog>

      <div className="flex jc:space-between ai:start mb:10px">
        <div className="flex flex:col gap-y:10px">
          <p>ID: {statement.tx_id}</p>
          <p>Имя: {statement.sender_name}</p>
          <p>
            Сумма: {statement.amount} {statement.currency}
          </p>
          <p>Комментарий: {statement.purpose_text}</p>
        </div>

        <Button
          icon="pi pi-pen-to-square"
          outlined
          onClick={(event) => menuRef.current?.toggle(event)}
          aria-controls={`extract_panel_card_popup_menu_${statement.tx_id}`}
          aria-haspopup
        />
      </div>

      <div>
        {statement.auditLog && (
          <div>
            <p>
              Статус платежа: <Tag value={statement.auditLog.action} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
