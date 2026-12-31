import { Card, Empty, Skeleton } from "antd";
import { abreviarId } from "../../../shared/tabla/estados";
import { WarningOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import type { Anomalia } from "../hooks/useAnomalias";
import { paleta } from "../../../theme/theme.operador";

const MAX_ANOMALIAS = 5;

const pct = (v?: string | number) => {
  const n = Number(v) * 100;
  return isNaN(n) ? "–" : `${n.toLocaleString("es-AR", { maximumFractionDigits: 1 })} %`;
};

export const InicioAnomalias: React.FC<{
  anomalias: Anomalia[];
  cargando: boolean;
  conError: boolean;
}> = ({ anomalias, cargando, conError }) => {
  const ordenadas = [...anomalias].sort(
    (a, b) => (Number(b.pct_rebotados) || 0) - (Number(a.pct_rebotados) || 0),
  );

  return (
    <Card
      title="Anomalías de envío"
      extra={<Link to="/monitoreo">Ir a Monitoreo</Link>}
      style={{ height: "100%" }}
    >
      {cargando ? (
        <Skeleton active paragraph={{ rows: 4 }} />
      ) : conError ? (
        <Empty description="No se pudo consultar Monitoreo" />
      ) : ordenadas.length === 0 ? (
        <Empty description="Sin anomalías" />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          {ordenadas.slice(0, MAX_ANOMALIAS).map((a) => (
            <li
              key={`${a.cliente}-${a.id_lote}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 10px",
                borderRadius: 8,
                background: paleta.errorFondo,
              }}
            >
              <WarningOutlined style={{ color: paleta.error }} aria-hidden="true" />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {a.nombre_lote ?? `Lote ${abreviarId(String(a.id_lote ?? ""))}`}
                </div>
                <div
                  title={String(a.id_lote ?? "")}
                  style={{ fontSize: 12, color: paleta.textoSuave, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                >
                  {a.cliente} · lote {abreviarId(String(a.id_lote ?? ""))}
                </div>
              </div>
              <div style={{ textAlign: "right", fontSize: 12 }}>
                <div style={{ color: paleta.error, fontWeight: 600 }}>{pct(a.pct_rebotados)}</div>
                <div style={{ color: paleta.textoSuave }}>rebote</div>
              </div>
            </li>
          ))}
          {ordenadas.length > MAX_ANOMALIAS && (
            <li>
              <Link to="/monitoreo" style={{ fontSize: 12, fontWeight: 500 }}>
                y {ordenadas.length - MAX_ANOMALIAS} más
              </Link>
            </li>
          )}
        </ul>
      )}
    </Card>
  );
};
