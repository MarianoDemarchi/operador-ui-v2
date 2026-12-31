import { Card, Skeleton, Typography } from "antd";
import type { ReactNode } from "react";
import { paleta } from "../../../theme/theme.operador";

const { Text } = Typography;

export interface Indicador {
  clave: string;
  titulo: string;
  valor: ReactNode;
  nota?: ReactNode;
  tono?: "normal" | "bien" | "atencion";
  cargando?: boolean;
}

const colorNota = {
  normal: paleta.textoSuave,
  bien: paleta.exito,
  atencion: paleta.error,
};

export const InicioIndicadores: React.FC<{ indicadores: Indicador[] }> = ({
  indicadores,
}) => (
  <section
    aria-label="Indicadores del período"
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
      gap: 16,
    }}
  >
    {indicadores.map((i) => (
      <Card key={i.clave} styles={{ body: { padding: "16px 18px" } }}>
        <Text type="secondary" style={{ fontSize: 13, fontWeight: 500 }}>
          {i.titulo}
        </Text>
        {i.cargando ? (
          <Skeleton active title={false} paragraph={{ rows: 2 }} />
        ) : (
          <>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
                margin: "4px 0 2px",
              }}
            >
              {i.valor}
            </div>
            {i.nota && (
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: colorNota[i.tono ?? "normal"],
                }}
              >
                {i.nota}
              </div>
            )}
          </>
        )}
      </Card>
    ))}
  </section>
);
