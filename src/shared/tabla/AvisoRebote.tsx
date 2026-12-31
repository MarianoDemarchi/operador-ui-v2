import { WarningFilled } from "@ant-design/icons";
import { paleta } from "../../theme/theme.operador";
import { UMBRAL_REBOTE_ALTO } from "../formato";

// Resumen para la barra de la grilla: cuántos lotes visibles tienen rebote alto.
export const AvisoRebote: React.FC<{ cantidad: number }> = ({ cantidad }) =>
  cantidad ? (
    <span style={{ color: paleta.error, fontSize: 13, fontWeight: 600 }} role="status">
      <WarningFilled style={{ marginRight: 6 }} />
      {cantidad} {cantidad === 1 ? "lote" : "lotes"} con rebote alto (≥ {UMBRAL_REBOTE_ALTO * 100} %)
    </span>
  ) : null;
