import { MailOutlined, WhatsAppOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { Emision } from "../models/emision.model";
import { EstadoTag } from "../../../shared/tabla/EstadoTag";
import { ConIcono } from "../../../shared/tabla/ConIcono";
import type { TonoEstado } from "../../../shared/tabla/estados";
import {
  mostrarCantidad,
  opcionesDeFiltro,
  ordenarCantidad,
  tiempoDeFecha,
} from "../../../shared/formato";
import { paleta } from "../../../theme/theme.operador";

const ESTADOS: Record<string, { tono: TonoEstado; texto: string; enCurso?: boolean }> = {
  "Ok para subir": { tono: "info", texto: "Ok para subir" },
  "Validacion Correcta": { tono: "info", texto: "Validación correcta" },
  "Archivos Subidos": { tono: "exito", texto: "Archivos subidos" },
  Aguarde: { tono: "aviso", texto: "Aguarde", enCurso: true },
};
const CONTROLAR = { tono: "error" as const, texto: "Controlar emisión" };

// Envío al centro operativo, según calcularCentroOperativo (useEmisionQuery).
const CENTRO_OPERATIVO: Record<number, { texto: string; ayuda: string; color: string }> = {
  1: { texto: "Enviado", ayuda: "Email enviado a centro operativo", color: paleta.exito },
  2: { texto: "Falta envío", ayuda: "Falta envío a centro operativo", color: paleta.primario },
  3: { texto: "Sin CO", ayuda: "No contiene centro operativo", color: paleta.textoSuave },
};
const REVISAR = { texto: "Revisar", ayuda: "Revisar emisión", color: paleta.error };

export const estadoDeEmision = (estado: string) => ESTADOS[estado] ?? CONTROLAR;

// Las opciones de filtro salen de los datos cargados.
export const crearColumnasEmision = (filas: Emision[]): ColumnsType<Emision> => [
  {
    title: "ID",
    dataIndex: "id_emision",
    width: 76,
    sorter: (a, b) => Number(a.id_emision) - Number(b.id_emision),
    render: (v) => <span style={{ color: paleta.textoSuave }}>{v}</span>,
  },
  {
    title: "Servicio",
    dataIndex: "servicio",
    width: 96,
    filters: opcionesDeFiltro(filas, (e) => e.servicio),
    onFilter: (v, e) => e.servicio === v,
    render: (v) => <b style={{ fontWeight: 600 }}>{v}</b>,
  },
  {
    title: "Distribuidora",
    dataIndex: "distribuidora",
    width: 104,
    filters: opcionesDeFiltro(filas, (e) => e.distribuidora),
    onFilter: (v, e) => e.distribuidora === v,
  },
  {
    title: "Fecha",
    dataIndex: "fecha",
    width: 104,
    sorter: (a, b) => tiempoDeFecha(a.fecha) - tiempoDeFecha(b.fecha),
    render: (v: string) => v?.replace(/\s+/g, ""),
  },
  {
    title: "Comprobantes",
    dataIndex: "comprobantes",
    align: "right",
    width: 124,
    className: "celda-numero",
    sorter: (a, b) => ordenarCantidad(a.comprobantes, b.comprobantes),
    render: (v) => mostrarCantidad(v),
  },
  {
    title: "Estado",
    key: "estado",
    width: 150,
    filters: [...new Set(filas.map((e) => estadoDeEmision(e.estado).texto))].map((t) => ({ text: t, value: t })),
    onFilter: (v, e) => estadoDeEmision(e.estado).texto === v,
    render: (_, r) => {
      const e = estadoDeEmision(r.estado);
      return <EstadoTag tono={e.tono} texto={e.texto} enCurso={"enCurso" in e && e.enCurso} />;
    },
  },
  {
    title: "Envío CO",
    key: "centroOperativo",
    width: 112,
    render: (_, r) => {
      const co = CENTRO_OPERATIVO[r.centroOperativo ?? 0] ?? REVISAR;
      return <ConIcono icono={<MailOutlined />} {...co} />;
    },
  },
  {
    title: "Telegram",
    key: "envia_telegram",
    width: 104,
    render: (_, r) => {
      const ok = r?.envia_telegram?.resultado === 0;
      return (
        <ConIcono
          icono={<WhatsAppOutlined />}
          color={ok ? paleta.exito : paleta.error}
          texto={ok ? "Enviado" : "No enviado"}
          ayuda={ok ? "Telegram sms enviado" : "Sms no enviado"}
        />
      );
    },
  },
];
