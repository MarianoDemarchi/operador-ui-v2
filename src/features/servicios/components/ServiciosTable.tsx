import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useState } from "react";
import type { Servicio } from "../models/servicio.model";
import { ServiciosToogleButton } from "./ServiciosTooggleButton";
import { useUI } from "../../../context/UIContext";
import { TablaPanel } from "../../../shared/tabla/TablaPanel";
import { EstadoTag } from "../../../shared/tabla/EstadoTag";
import { coincide } from "../../../shared/formato";

interface Props {
  data: Servicio[];
  isFetching: boolean;
  onToggle: (servicio: Servicio) => void;
}

// Se respeta la regla que ya usaba la pantalla: estado distinto de 0 = activo.
const activo = (s: Servicio) => s.estado !== 0;

export const ServicioTable: React.FC<Props> = ({
  data,
  isFetching,
  onToggle,
}) => {
  const { showLogs } = useUI();
  const [busqueda, setBusqueda] = useState("");
  const filas = Array.isArray(data) ? data : [];
  const visibles = filas.filter((s) => coincide(busqueda, s.nombre, s.codigo));
  const activos = filas.filter(activo).length;

  const columns: ColumnsType<Servicio> = [
    {
      title: "Servicio",
      dataIndex: "nombre",
      key: "nombre",
      sorter: (a, b) => String(a.nombre).localeCompare(String(b.nombre), "es"),
    },
    {
      title: "Estado",
      width: 140,
      filters: [
        { text: "Activos", value: "activo" },
        { text: "Inactivos", value: "inactivo" },
      ],
      onFilter: (v, s) => (v === "activo") === activo(s),
      render: (_, s) =>
        activo(s) ? (
          <EstadoTag tono="exito" texto="Activo" />
        ) : (
          <EstadoTag tono="error" texto="Inactivo" />
        ),
    },
    {
      title: "Acción",
      width: 160,
      render: (_, s) => (
        <ServiciosToogleButton servicio={s} onConfirm={onToggle} />
      ),
    },
  ];

  if (filas.length === 0) return null;

  return (
    <TablaPanel
      total={visibles.length}
      unidad={visibles.length === 1 ? "servicio" : "servicios"}
      busqueda={{ valor: busqueda, onChange: setBusqueda, placeholder: "Buscar servicio" }}
      extra={
        <span style={{ fontSize: 13, color: "#6B7280" }}>
          {activos} activos · {filas.length - activos} inactivos
        </span>
      }
    >
      <Table<Servicio>
        rowKey="id"
        scroll={{ y: !showLogs ? 600 : 400 }}
        size="middle"
        loading={isFetching}
        columns={columns}
        dataSource={visibles}
        pagination={false}
        locale={{ emptyText: "Ningún servicio coincide con la búsqueda" }}
      />
    </TablaPanel>
  );
};
