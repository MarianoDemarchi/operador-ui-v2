import { Table } from "antd";
import { IdCelda } from "../../../shared/tabla/IdCelda";
import type { Lote } from "../models/lote.model";
import React, { useCallback, useMemo, useState } from "react";
import { LoteArchivosTable } from "./LotesArchivosTable";
import type { ColumnsType } from "antd/es/table";
import type { Archivo } from "../models/archivo.model";
import { useUI } from "../../../context/UIContext";
import { TablaPanel } from "../../../shared/tabla/TablaPanel";
import { EstadoTag } from "../../../shared/tabla/EstadoTag";
import { loteEnCurso, tonoDeLote } from "../../../shared/tabla/estados";
import {
  coincide,
  mostrarCantidad,
  opcionesDeFiltro,
  ordenarCantidad,
  porcentajeDe,
  reboteAlto,
  tasaDeRebote,
  tiempoDeFecha,
} from "../../../shared/formato";
import { paleta } from "../../../theme/theme.operador";
import { ReboteCelda } from "../../../shared/tabla/ReboteCelda";
import { AvisoRebote } from "../../../shared/tabla/AvisoRebote";

const normalizeArchivos = (archivos?: string | Archivo[]): Archivo[] => {
  if (!archivos) return [];
  if (Array.isArray(archivos)) return archivos;

  try {
    const parsed = JSON.parse(archivos);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const LotesTable: React.FC<{ data: Lote[]; isFetching: boolean }> =
  React.memo(({ data, isFetching }) => {
    const { showLogs } = useUI();
    const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([]);
    const [busqueda, setBusqueda] = useState("");
    const filas = useMemo(() => (Array.isArray(data) ? data : []), [data]);

    const columns: ColumnsType<Lote> = useMemo(
      () => [
        {
          title: "ID lote",
          dataIndex: "id_lote",
          width: 120,
          render: (v) => <IdCelda id={v} />,
        },
        {
          title: "Cliente",
          dataIndex: "nombre",
          width: 110,
          ellipsis: true,
          filters: opcionesDeFiltro(filas, (l) => l.nombre),
          onFilter: (v, l) => l.nombre === v,
        },
        { title: "Nombre", dataIndex: "l_nombre", ellipsis: true },
        {
          title: "Estado",
          dataIndex: "estado",
          width: 140,
          filters: opcionesDeFiltro(filas, (l) => l.estado),
          onFilter: (v, l) => l.estado === v,
          render: (estado: string) => (
            <EstadoTag tono={tonoDeLote(estado)} texto={estado} enCurso={loteEnCurso(estado)} />
          ),
        },
        {
          title: "Enviado",
          dataIndex: "ts_enviado",
          width: 160,
          render: (v) => <span style={{ whiteSpace: "nowrap" }}>{v}</span>,
          sorter: (a, b) => tiempoDeFecha(a.ts_enviado) - tiempoDeFecha(b.ts_enviado),
          defaultSortOrder: "descend",
        },
        {
          title: "Mensajes",
          dataIndex: "mensajes",
          align: "right",
          width: 100,
          className: "celda-numero",
          sorter: (a, b) => ordenarCantidad(a.mensajes, b.mensajes),
          render: (v) => mostrarCantidad(v),
        },
        {
          title: "Entregados",
          dataIndex: "entregados",
          align: "right",
          width: 136,
          className: "celda-numero",
          render: (v, l) => (
            <span style={{ whiteSpace: "nowrap" }}>
              {mostrarCantidad(v)}{" "}
              <span style={{ color: paleta.exito, fontWeight: 600, fontSize: 12 }}>
                {porcentajeDe(v, l.mensajes)}
              </span>
            </span>
          ),
        },
        {
          title: "Rebotados",
          dataIndex: "rebotados",
          align: "right",
          className: "celda-numero",
          width: 150,
          // Ordena por porcentaje rebotado, no por cantidad: es lo que avisa.
          sorter: (a, b) =>
            (tasaDeRebote(a.rebotados, a.mensajes) ?? -1) -
            (tasaDeRebote(b.rebotados, b.mensajes) ?? -1),
          filters: [{ text: "Rebote alto", value: "alto" }],
          onFilter: (_, l) => reboteAlto(l.rebotados, l.mensajes),
          render: (v, l) => <ReboteCelda rebotados={v} mensajes={l.mensajes} />,
        },
      ],
      [filas],
    );

    const expandedRowRender = useCallback(
      (record: Lote) => (
        <LoteArchivosTable archivos={normalizeArchivos(record.archivos)} />
      ),
      [],
    );

    const visibles = filas.filter((l) =>
      coincide(busqueda, l.id_lote, l.nombre, l.l_nombre, l.servicio),
    );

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
        <Table<Lote>
          rowKey="id_lote"
          size="middle"
          pagination={false}
          sticky
          scroll={{ y: !showLogs ? 700 : 400, x: 1000 }}
          loading={isFetching}
          columns={columns}
          dataSource={visibles}
          rowClassName={(l) => (reboteAlto(l.rebotados, l.mensajes) ? "fila-alerta" : "")}
          locale={{ emptyText: busqueda ? "Ningún lote coincide con la búsqueda" : "No hay lotes" }}
          expandable={{
            expandedRowKeys,
            onExpand: (expanded, record) => {
              setExpandedRowKeys((prev) =>
                expanded
                  ? [...prev, record.id_lote]
                  : prev.filter((k) => k !== record.id_lote),
              );
            },
            expandedRowRender,
          }}
        />
      </TablaPanel>
    );
  });
