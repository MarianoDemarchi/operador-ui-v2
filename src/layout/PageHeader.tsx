import { Button, Space, Typography } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";

const { Title, Text } = Typography;

interface Props {
  titulo: ReactNode;
  descripcion?: ReactNode;
  // Si viene, se muestra el botón de recargar al lado del título.
  onReload?: () => void;
  recargando?: boolean;
  etiquetaRecargar?: string;
  // Botones de la pantalla, a la derecha (pasan abajo en pantallas chicas).
  acciones?: ReactNode;
}

// Encabezado común de las pantallas del portal (MAN-1100): mismo título,
// descripción, recarga y lugar para las acciones en todas.
export const PageHeader: React.FC<Props> = ({
  titulo,
  descripcion,
  onReload,
  recargando = false,
  etiquetaRecargar = "Recargar",
  acciones,
}) => (
  <div
    style={{
      marginBottom: 20,
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    }}
  >
    <div style={{ flex: "1 1 320px", minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <Title level={3} style={{ margin: 0 }}>
          {titulo}
        </Title>
        {onReload && (
          <Button
            type="text"
            icon={<ReloadOutlined spin={recargando} />}
            aria-label={etiquetaRecargar}
            onClick={onReload}
          />
        )}
      </div>
      {descripcion && (
        <Text type="secondary" style={{ display: "block", maxWidth: 820 }}>
          {descripcion}
        </Text>
      )}
    </div>
    {acciones && <Space wrap>{acciones}</Space>}
  </div>
);
