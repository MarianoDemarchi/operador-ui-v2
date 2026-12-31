import { Table } from "antd";
import type { Tarea } from "../models/tarea.model";
import { useMemo, useState } from "react";
import { crearColumnasTarea, tareaExcedida } from "./columns";
import { useUI } from "../../../context/UIContext";
import { TablaPanel } from "../../../shared/tabla/TablaPanel";
import { coincide } from "../../../shared/formato";

export const TareaTable: React.FC<{
  onSelect: (tarea: Tarea) => void;
  data: Tarea[];
  loading: boolean;
  isFetching: boolean;
}> = ({ data, isFetching, onSelect }) => {
  const { showLogs } = useUI();
  const [busqueda, setBusqueda] = useState("");
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const filas = useMemo(
    () =>
      Array.isArray(data)
        ? data.filter((e) => e?.accion_pendiente !== "CSV_Entrega_AD")
        : [],
    [data],
  );
  const columnas = useMemo(() => crearColumnasTarea(filas), [filas]);
  const visibles = filas.filter((t) =>
    coincide(busqueda, t.id_lote, t.nombre, t.descripcion, t.l_nombre, t.accion_pendiente),
  );
  const excedidas = filas.filter(tareaExcedida).length;

  const toggleRowSelection = (record: Tarea) => {
    if (!tareaExcedida(record)) return; // solo las excedidas se pueden accionar
    onSelect(record);
    const key = record.id_lote;
    if (selectedRowKeys.includes(key)) {
      setSelectedRowKeys([]); // si ya estaba seleccionada, deselecciona
    } else {
      setSelectedRowKeys([key]); // selecciona solo esta fila
    }
  };

  return (
    <TablaPanel
      total={visibles.length}
      unidad={visibles.length === 1 ? "tarea" : "tareas"}
      busqueda={{
        valor: busqueda,
        onChange: setBusqueda,
        placeholder: "Buscar por cliente, lote o acción",
      }}
      extra={
        excedidas > 0 && (
          <span style={{ fontSize: 13, color: "#B42318", fontWeight: 500 }}>
            {excedidas} {excedidas === 1 ? "excedida" : "excedidas"} · clic en la fila para seleccionar
          </span>
        )
      }
    >
      <Table<Tarea>
        scroll={{ y: !showLogs ? 700 : 400, x: 940 }}
        rowKey="id_lote"
        size="middle"
        pagination={false}
        loading={isFetching}
        columns={columnas}
        dataSource={visibles}
        locale={{ emptyText: busqueda ? "Ninguna tarea coincide con la búsqueda" : "No hay tareas pendientes" }}
        rowClassName={(record) =>
          [
            tareaExcedida(record) ? "fila-clicable fila-alerta" : "fila-bloqueada",
            selectedRowKeys.includes(record.id_lote) ? "fila-seleccionada" : "",
          ].join(" ")
        }
        onRow={(record) => ({
          onClick: () => toggleRowSelection(record),
        })}
      />
    </TablaPanel>
  );
};
