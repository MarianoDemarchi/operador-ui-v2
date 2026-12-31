import { Card, Table, Tag, Typography } from "antd";
import { abreviarId } from "../../../shared/tabla/estados";
import type { ColumnsType } from "antd/es/table";
import { Link } from "react-router-dom";
import type { Lote } from "../../lotes/models/lote.model";
import { paleta } from "../../../theme/theme.operador";
import { parseFecha } from "../helpers/periodo";
import { mostrarCantidad, porcentajeDe } from "../../../shared/formato";
import { ReboteCelda } from "../../../shared/tabla/ReboteCelda";

const { Text } = Typography;

const COLOR_ESTADO: Record<string, string> = {
  "Enviado OK": "green",
  "Preparado OK": "blue",
  "Preparado ERROR": "red",
  Preparando: "orange",
};

const MAX_LOTES = 6;

const columnas: ColumnsType<Lote> = [
  {
    title: "Lote",
    dataIndex: "l_nombre",
    ellipsis: true,
    render: (nombre: string, l) => (
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.35, minWidth: 0 }}>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{nombre}</span>
        <Text type="secondary" style={{ fontSize: 12 }} ellipsis={{ tooltip: `${l.id_lote} · ${l.nombre}` }}>
          {abreviarId(String(l.id_lote ?? ""))} · {l.nombre}
        </Text>
      </span>
    ),
  },
  {
    title: "Estado",
    dataIndex: "estado",
    width: 140,
    render: (estado: string) => <Tag color={COLOR_ESTADO[estado] ?? "default"}>{estado}</Tag>,
  },
  {
    title: "Enviado",
    dataIndex: "ts_enviado",
    width: 110,
    render: (v: string) => {
      const f = parseFecha(v);
      if (!f) return v;
      const p = (n: number) => String(n).padStart(2, "0");
      return `${p(f.getDate())}/${p(f.getMonth() + 1)} ${p(f.getHours())}:${p(f.getMinutes())}`;
    },
  },
  {
    title: "Mensajes",
    dataIndex: "mensajes",
    align: "right",
    width: 100,
    render: (v: unknown) => mostrarCantidad(v),
  },
  {
    title: "Entregados",
    key: "entregados",
    align: "right",
    width: 100,
    render: (_, l) => (
      <span style={{ color: paleta.exito, fontWeight: 600 }}>
        {porcentajeDe(l.entregados, l.mensajes) || "—"}
      </span>
    ),
  },
  {
    title: "Rebotados",
    dataIndex: "rebotados",
    align: "right",
    width: 110,
    render: (v: unknown, l) => <ReboteCelda rebotados={v} mensajes={l.mensajes} soloPorcentaje />,
  },
];

export const InicioLotesRecientes: React.FC<{ lotes: Lote[]; cargando: boolean }> = ({
  lotes,
  cargando,
}) => {
  const recientes = [...lotes]
    .sort(
      (a, b) =>
        (parseFecha(b.ts_enviado)?.getTime() ?? 0) -
        (parseFecha(a.ts_enviado)?.getTime() ?? 0),
    )
    .slice(0, MAX_LOTES);

  return (
    <Card
      title="Lotes de envío recientes"
      extra={<Link to="/lotesV2">Ir a Envíos</Link>}
      styles={{ body: { padding: 0 } }}
      style={{ height: "100%" }}
    >
      <Table<Lote>
        rowKey="id_lote"
        size="small"
        columns={columnas}
        dataSource={recientes}
        loading={cargando}
        pagination={false}
        scroll={{ x: 680 }}
        locale={{ emptyText: "No hay lotes para mostrar" }}
      />
    </Card>
  );
};
