import { Tooltip } from "antd";
import { WarningFilled } from "@ant-design/icons";
import { paleta } from "../../theme/theme.operador";
import {
  UMBRAL_REBOTE_ALTO,
  mostrarCantidad,
  porcentajeDe,
  reboteAlto,
} from "../formato";

// Rebotados con su porcentaje; si supera el umbral, ícono de aviso y tooltip.
export const ReboteCelda: React.FC<{ rebotados: unknown; mensajes: unknown; soloPorcentaje?: boolean }> = ({
  rebotados,
  mensajes,
  soloPorcentaje,
}) => {
  const pct = porcentajeDe(rebotados, mensajes);
  const alto = reboteAlto(rebotados, mensajes);
  if (soloPorcentaje && !pct) return <>—</>;
  const contenido = (
    <span style={{ whiteSpace: "nowrap", color: alto ? paleta.error : undefined }}>
      {alto && <WarningFilled style={{ marginRight: 4 }} aria-label="Rebote alto" />}
      {!soloPorcentaje && mostrarCantidad(rebotados)}
      {pct && (
        <span
          style={{
            marginLeft: soloPorcentaje ? 0 : 4,
            color: alto ? paleta.error : paleta.textoSuave,
            fontWeight: 600,
            fontSize: 12,
          }}
        >
          {pct}
        </span>
      )}
    </span>
  );
  if (!alto) return contenido;
  const umbral = `${UMBRAL_REBOTE_ALTO * 100} %`;
  return <Tooltip title={`Rebote alto: ${pct} de los mensajes (aviso desde ${umbral})`}>{contenido}</Tooltip>;
};
