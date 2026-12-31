import { Table } from "antd";
import { IdCelda } from "../../../shared/tabla/IdCelda";
import type { ColumnsType } from "antd/es/table";
import type { LoteLegacy } from "../models/lote-legacy.model";
import { LotesRowExpand } from "./LotesLegacyRow";
import { useUI } from "../../../context/UIContext";
import { useState } from "react";
import { TablaPanel } from "../../../shared/tabla/TablaPanel";
import { EstadoTag } from "../../../shared/tabla/EstadoTag";
import { loteEnCurso, tonoDeLote } from "../../../shared/tabla/estados";
import {
  coincide,
  mostrarCantidad,
  opcionesDeFiltro,
  ordenarCantidad,
  reboteAlto,
} from "../../../shared/formato";
import { ReboteCelda } from "../../../shared/tabla/ReboteCelda";
import { AvisoRebote } from "../../../shared/tabla/AvisoRebote";
interface Props {
  data: LoteLegacy[];
  onSelect: (lote: LoteLegacy) => void;
  selected?: LoteLegacy;
  isFetching: boolean;
  isLoading: boolean;
}

export const LotesLegacyTable: React.FC<Props> = ({
  data,
  onSelect,
  selected,
  isFetching,
  isLoading,
}) => {
  const { showLogs } = useUI();

  const [busqueda, setBusqueda] = useState("");
  // Los lotes comunes de Factura Digital no se muestran, salvo los reenvíos.
  const filas = (Array.isArray(data) ? data : []).filter(
    (e) =>
      !(e.descripcion?.includes("Factura Digital Comunes ") && !e.l_nombre?.includes("REENVIO")),
  );
  const visibles = filas.filter((l) =>
    coincide(busqueda, l.id_lote, l.nombre, l.l_nombre, l.descripcion),
  );

  const columns: ColumnsType<LoteLegacy> = [
    {
      title: "ID lote",
      dataIndex: "id_lote",
      responsive: ["md"], // se oculta primero
      width: 120,
      render: (v) => <IdCelda id={v} />,
    },
    {
      title: "Cliente",
      dataIndex: "nombre",
      responsive: ["sm"], // se oculta en mobile
      ellipsis: true,
      width: 130,
      filters: opcionesDeFiltro(filas, (l) => l.nombre),
      onFilter: (v, l) => l.nombre === v,
    },
    {
      title: "Nombre",
      dataIndex: "l_nombre",
      ellipsis: true,

      // 👇 siempre visible (columna principal)
    },
    {
      title: "Preparado",
      responsive: ["sm"], // visible desde tablet
      ellipsis: true,
      width: 160,
      render: (_, r) =>
        r.estado === "Preparado OK" ? r.ts_preparado : r.ts_enviado,
    },
    {
      title: "Estado",
      // 👇 siempre visible (clave UX)
      render: (_, r) => (
        <EstadoTag tono={tonoDeLote(r.estado)} texto={r.estado} enCurso={loteEnCurso(r.estado)} />
      ),
      width: 160,
      filters: opcionesDeFiltro(filas, (l) => l.estado),
      onFilter: (v, l) => l.estado === v,
    },
    {
      title: "Mensajes",
      align: "right",
      width: 110,
      className: "celda-numero",
      sorter: (a, b) => ordenarCantidad(a.mensajes, b.mensajes),
      render: (_, r) => mostrarCantidad(r.mensajes),
    },
    {
      title: "Entregados",
      align: "right",
      width: 110,
      className: "celda-numero",
      render: (_, r) => mostrarCantidad(r.entregados),
    },
    {
      title: "Rebotados",
      align: "right",
      width: 150,
      className: "celda-numero",
      filters: [{ text: "Rebote alto", value: "alto" }],
      onFilter: (_, r) => reboteAlto(r.rebotados, r.mensajes),
      render: (_, r) => <ReboteCelda rebotados={r.rebotados} mensajes={r.mensajes} />,
    },
  ];

  return (
    <TablaPanel
      total={visibles.length}
      unidad={visibles.length === 1 ? "lote" : "lotes"}
      extra={<AvisoRebote cantidad={visibles.filter((l) => reboteAlto(l.rebotados, l.mensajes)).length} />}
      busqueda={{
        valor: busqueda,
        onChange: setBusqueda,
        placeholder: "Buscar por ID, cliente o nombre",
      }}
    >
      <Table<LoteLegacy>
        loading={isLoading || isFetching}
        pagination={false}
        sticky
        size="middle"
        scroll={{ y: !showLogs ? 700 : 400, x: 900 }}
        rowKey="id_lote"
        columns={columns}
        dataSource={visibles}
        locale={{ emptyText: busqueda ? "Ningún lote coincide con la búsqueda" : "No hay lotes" }}
        expandable={{
          expandedRowRender: (row) => <LotesRowExpand lote={row} />,
          rowExpandable: (row) => row.estado !== "Enviado OK",
        }}
        rowClassName={(r) =>
          [
            "fila-clicable",
            selected?.id_lote === r.id_lote ? "fila-seleccionada" : "",
            r.estado === "Error" || r.estado === "Preparado ERROR" || reboteAlto(r.rebotados, r.mensajes)
              ? "fila-alerta"
              : "",
          ].join(" ")
        }
        onRow={(record) => ({
          onClick: () => onSelect(record),
        })}
      />
    </TablaPanel>
  );
};
