import { Table } from "antd";
import { useMemo, useState } from "react";
import { crearColumnasEmision } from "./columns";
import type { Emision } from "../models/emision.model";
import { EmisionesRowExpand } from "./EmisionRow";
import type { Cabecera } from "../models/cabecera.model";
import { useUI } from "../../../context/UIContext";
import { TablaPanel } from "../../../shared/tabla/TablaPanel";
import { coincide } from "../../../shared/formato";

interface Props {
  data: Emision[];
  selected?: Emision;
  onSelect?: (e: Emision) => void;
  isFetching: boolean;
  isLoading: boolean;
  onEnviarEmail?: (emision: Emision, cabecera: Cabecera) => void;
}

export const EmisionesTable: React.FC<Props> = ({
  data,
  selected,
  onSelect,
  isFetching,
  isLoading,
  onEnviarEmail,
}) => {
  const { showLogs } = useUI();
  const [busqueda, setBusqueda] = useState("");
  const filas = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const columnas = useMemo(() => crearColumnasEmision(filas), [filas]);
  const visibles = filas.filter((e) =>
    coincide(busqueda, e.id_emision, e.servicio, e.distribuidora, e.proceso, e.fecha),
  );

  return (
    <TablaPanel
      total={visibles.length}
      unidad={visibles.length === 1 ? "emisión" : "emisiones"}
      busqueda={{
        valor: busqueda,
        onChange: setBusqueda,
        placeholder: "Buscar por ID, servicio o distribuidora",
      }}
    >
      <Table<Emision>
        scroll={{ y: !showLogs ? 600 : 400, x: 880 }}
        loading={isLoading || isFetching}
        pagination={false}
        rowKey="id_emision"
        columns={columnas}
        size="middle"
        dataSource={visibles}
        locale={{ emptyText: busqueda ? "Ninguna emisión coincide con la búsqueda" : "No hay emisiones" }}
        expandable={{
          expandedRowRender: (row) =>
            row.cabeceras ? (
              <EmisionesRowExpand
                cabecerasJson={row.cabeceras}
                onClick={(cabecera) => onEnviarEmail?.(row, cabecera)}
              />
            ) : null,
          rowExpandable: (row) => Boolean(row.cabeceras),
        }}
        rowClassName={(r) =>
          selected?.id_emision === r.id_emision
            ? "fila-clicable fila-seleccionada"
            : "fila-clicable"
        }
        onRow={(record) => ({
          onClick: () => onSelect?.(record),
        })}
      />
    </TablaPanel>
  );
};
