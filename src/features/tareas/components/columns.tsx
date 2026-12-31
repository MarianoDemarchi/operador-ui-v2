import type { ColumnsType } from "antd/es/table";
import { IdCelda } from "../../../shared/tabla/IdCelda";
import type { Tarea } from "../models/tarea.model";
import { EstadoTag } from "../../../shared/tabla/EstadoTag";
import { opcionesDeFiltro, tiempoDeFecha } from "../../../shared/formato";

// Un tiempo negativo («-…») está en plazo: la tarea no se puede accionar todavía.
// Uno positivo está excedido y es la que se puede seleccionar para reenviar.
export const tareaExcedida = (t: Tarea): boolean =>
  !String(t.tiempo_excedido ?? "").startsWith("-");

export const crearColumnasTarea = (filas: Tarea[]): ColumnsType<Tarea> => [
  {
    title: "Tiempo",
    key: "tiempo_excedido",
    width: 130,
    filters: [
      { text: "Excedidas", value: "excedida" },
      { text: "En plazo", value: "plazo" },
    ],
    onFilter: (v, t) => (v === "excedida") === tareaExcedida(t),
    render: (_, t) =>
      tareaExcedida(t) ? (
        <EstadoTag tono="error" texto={`Excedida ${t.tiempo_excedido ?? ""}`.trim()} />
      ) : (
        <EstadoTag tono="neutro" texto="En plazo" />
      ),
  },
  {
    title: "Cliente",
    dataIndex: "nombre",
    width: 130,
    ellipsis: true,
    filters: opcionesDeFiltro(filas, (t) => t.nombre),
    onFilter: (v, t) => t.nombre === v,
  },
  { title: "Servicio", dataIndex: "descripcion", width: 170, ellipsis: true },
  {
    title: "ID lote",
    dataIndex: "id_lote",
    width: 120,
    render: (v) => <IdCelda id={v} />,
  },
  { title: "Nombre", dataIndex: "l_nombre", width: 170, ellipsis: true },
  {
    title: "Enviado",
    dataIndex: "ts_enviado",
    width: 160,
    render: (v) => <span style={{ whiteSpace: "nowrap" }}>{v}</span>,
    sorter: (a, b) => tiempoDeFecha(a.ts_enviado) - tiempoDeFecha(b.ts_enviado),
  },
  {
    title: "Acción pendiente",
    dataIndex: "accion_pendiente",
    width: 170,
    filters: opcionesDeFiltro(filas, (t) => t.accion_pendiente),
    onFilter: (v, t) => t.accion_pendiente === v,
    render: (v) => <b style={{ fontWeight: 600 }}>{v}</b>,
  },
  { title: "Detalle", dataIndex: "detalle", ellipsis: true },
];
