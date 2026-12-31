import { Tooltip, Typography } from "antd";
import { paleta } from "../../theme/theme.operador";
import { abreviarId } from "./estados";

// ID de lote en una sola línea: abreviado si es largo, completo en el tooltip
// y con botón para copiarlo. El clic en copiar no selecciona la fila.
export const IdCelda: React.FC<{ id: unknown; color?: string }> = ({
  id,
  color = paleta.textoSuave,
}) => {
  const completo = String(id ?? "");
  if (!completo) return null;
  const corto = abreviarId(completo);
  return (
    <span
      onClick={(e) => e.stopPropagation()}
      style={{ display: "inline-flex", maxWidth: "100%", whiteSpace: "nowrap" }}
    >
      <Typography.Text
        copyable={{ text: completo, tooltips: ["Copiar ID", "Copiado"] }}
        style={{ color, fontVariantNumeric: "tabular-nums" }}
      >
        {corto === completo ? (
          completo
        ) : (
          <Tooltip title={completo}>
            <span aria-label={completo}>{corto}</span>
          </Tooltip>
        )}
      </Typography.Text>
    </span>
  );
};
