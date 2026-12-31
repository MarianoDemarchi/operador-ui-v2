import { SyncOutlined } from "@ant-design/icons";
import { paleta } from "../../theme/theme.operador";

import type { TonoEstado } from "./estados";

const TONOS: Record<TonoEstado, { fondo: string; texto: string; punto: string }> = {
  exito: { fondo: paleta.exitoFondo, texto: paleta.exito, punto: "#2E7D32" },
  info: { fondo: paleta.infoFondo, texto: paleta.primario, punto: paleta.primario },
  aviso: { fondo: paleta.avisoFondo, texto: paleta.aviso, punto: "#ED6C02" },
  error: { fondo: paleta.errorFondo, texto: paleta.error, punto: "#D32F2F" },
  neutro: { fondo: "#F1F3F6", texto: "#4B5563", punto: "#9CA3AF" },
};

// Estado de una fila con el mismo aspecto en todas las grillas: punto de color
// y texto (no depende solo del color). `enCurso` agrega el ícono girando.
export const EstadoTag: React.FC<{
  tono: TonoEstado;
  texto: React.ReactNode;
  enCurso?: boolean;
}> = ({ tono, texto, enCurso }) => {
  const t = TONOS[tono];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: t.fondo,
        color: t.texto,
        borderRadius: 999,
        padding: "1px 10px",
        fontSize: 12,
        fontWeight: 500,
        lineHeight: "20px",
        whiteSpace: "nowrap",
      }}
    >
      {enCurso ? (
        <SyncOutlined spin style={{ fontSize: 11 }} aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          style={{ width: 6, height: 6, borderRadius: "50%", background: t.punto }}
        />
      )}
      {texto}
    </span>
  );
};
