import { Card, Typography } from "antd";
import { ExportOutlined } from "@ant-design/icons";

const { Text } = Typography;

export const PortalCard = ({
  href,
  logo,
  nombre,
}: {
  href: string;
  logo: string;
  nombre: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`Abrir ${nombre} en una pestaña nueva`}
    style={{ display: "block", height: "100%" }}
  >
    <Card hoverable style={{ height: "100%" }} styles={{ body: { padding: 20 } }}>
      <div
        style={{
          height: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={logo}
          alt=""
          style={{ maxWidth: "100%", maxHeight: 120, objectFit: "contain" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 12,
        }}
      >
        <Text strong>{nombre}</Text>
        <ExportOutlined aria-hidden="true" />
      </div>
    </Card>
  </a>
);
