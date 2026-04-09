import { Splitter, SplitterPanel } from "primereact/splitter";

import { useAppSelector } from "../store/hooks";
import { ExtractPanelCard } from "./statements/ExtractPanelCard";

export function ExtractsPanel() {
  const statements = useAppSelector((state) => state.statements);

  const panels = [
    {
      title: "Автоматически сматченные",
      icon: "pi pi-check-circle",
      parameterName: "autoMatched",
    },
    {
      title: "Под вопросом",
      icon: "pi pi-exclamation-triangle",
      parameterName: "questionable",
    },
    {
      title: "Не сматченные",
      icon: "pi pi-times-circle",
      parameterName: "unmatched",
    },
  ];

  return (
    <div className="flex flex:col">
      <Splitter style={{ minHeight: "70vh" }}>
        {panels.map((panel) => (
          <SplitterPanel
            key={panel.title}
            className="flex flex:col p:16px"
          >
            <h3 className="flex ai:center gap-x:10px mb:16px">
              <i className={panel.icon + " f:#06b6d4"}></i>
              <span className="f:#939393">{panel.title}</span>
            </h3>

            <div className="items flex flex:col gap-y:16px">
              {statements[panel.parameterName as keyof typeof statements].map(
                (s) => (
                  <ExtractPanelCard statement={s} />
                ),
              )}
            </div>
          </SplitterPanel>
        ))}
      </Splitter>
    </div>
  );
}
