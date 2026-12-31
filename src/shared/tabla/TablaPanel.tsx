import { Input, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";
import { useUI } from "../../context/UIContext";
import { paleta } from "../../theme/theme.operador";
import { formatoNumero } from "../formato";
import "../../table_transicion.css";
import "./tabla.css";

const { Text } = Typography;

interface Props {
  // Cantidad de filas visibles y su nombre («emisiones», «lotes»…).
  total: number;
  unidad: string;
  // Si viene, muestra el buscador; el filtrado lo hace cada grilla.
  busqueda?: {
    valor: string;
    onChange: (v: string) => void;
    placeholder: string;
  };
  extra?: ReactNode;
  children: ReactNode;
}

// Contenedor común de las grillas (MAN-1100): tarjeta blanca, barra con el
// buscador y el total, y la altura que se ajusta cuando se abre el panel de logs.
export const TablaPanel: React.FC<Props> = ({
  total,
  unidad,
  busqueda,
  extra,
  children,
}) => {
  const { showLogs } = useUI();
  return (
    <div
      className="tabla-panel"
      style={{
        background: "#fff",
        border: `1px solid ${paleta.borde}`,
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 12,
          padding: "12px 16px",
          borderBottom: `1px solid ${paleta.borde}`,
        }}
      >
        {busqueda && (
          <Input
            allowClear
            prefix={<SearchOutlined style={{ color: paleta.textoSuave }} aria-hidden="true" />}
            placeholder={busqueda.placeholder}
            aria-label={busqueda.placeholder}
            value={busqueda.valor}
            onChange={(e) => busqueda.onChange(e.target.value)}
            style={{ maxWidth: 320, flex: "1 1 220px" }}
          />
        )}
        <Text type="secondary" style={{ fontSize: 13 }} aria-live="polite">
          {formatoNumero(total)} {unidad}
        </Text>
        {extra && <div style={{ marginLeft: "auto" }}>{extra}</div>}
      </div>
      <div className={`table-container ${showLogs ? "logs-open" : "logs-closed"}`}>
        {children}
      </div>
    </div>
  );
};
