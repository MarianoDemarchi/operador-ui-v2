import { Button, Space, Typography } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";
const { Title, Text } = Typography;
export const LotesHeader: React.FC<{
  onReload: () => void;
  actions?: ReactNode;
}> = ({ onReload, actions }) => (
  <div
    style={{
      marginBottom: 16,
      display: "flex",
      flexWrap: "wrap",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12,
    }}
  >
    <div>
      <Title level={4}>
        Gestión de Envíos Digitales{" "}
        <Button
          type="text"
          icon={<ReloadOutlined />}
          aria-label="Recargar envíos"
          onClick={onReload}
        />
      </Title>
      <Text type="secondary">
        Visualiza el estado, el progreso y los resultados de los envíos.
      </Text>
    </div>
    {actions && <Space wrap>{actions}</Space>}
  </div>
);
