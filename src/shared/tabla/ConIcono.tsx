import { Tooltip } from "antd";

// Ícono + texto corto con la explicación en el tooltip (envío operativo, Telegram).
export const ConIcono: React.FC<{
  icono: React.ReactNode;
  color: string;
  texto: string;
  ayuda: string;
}> = ({ icono, color, texto, ayuda }) => (
  <Tooltip title={ayuda}>
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        color,
        fontSize: 12,
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      <span aria-hidden="true">{icono}</span>
      {texto}
    </span>
  </Tooltip>
);
