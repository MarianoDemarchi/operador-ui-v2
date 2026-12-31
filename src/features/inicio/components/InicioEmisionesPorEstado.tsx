import { Card, Empty, Skeleton } from "antd";
import { Link } from "react-router-dom";
import type { Emision } from "../../gestion-impresion/models/emision.model";
import { paleta } from "../../../theme/theme.operador";
import { formatoNumero, parseFecha } from "../helpers/periodo";

interface Grupo {
  clave: string;
  titulo: string;
  estados: string[];
  fondo: string;
  tinta: string;
  borde: string;
}

// Orden del circuito de una emisión: de lo que espera a lo que ya se subió.
const GRUPOS: Grupo[] = [
  { clave: "aguarde", titulo: "Aguarde", estados: ["Aguarde"], fondo: paleta.avisoFondo, tinta: paleta.aviso, borde: "#FCE3C8" },
  { clave: "controlar", titulo: "Controlar emisión", estados: ["Controlar Emision"], fondo: paleta.errorFondo, tinta: paleta.error, borde: "#F7CFCB" },
  { clave: "subir", titulo: "Listas para subir", estados: ["Ok para subir", "Validacion Correcta"], fondo: paleta.infoFondo, tinta: paleta.primario, borde: "#D6E2FB" },
  { clave: "subidas", titulo: "Archivos subidos", estados: ["Archivos Subidos"], fondo: paleta.exitoFondo, tinta: paleta.exito, borde: "#D3EBD5" },
];

const MAX_POR_GRUPO = 3;

const masRecientes = (a: Emision, b: Emision) =>
  (parseFecha(b.fecha)?.getTime() ?? 0) - (parseFecha(a.fecha)?.getTime() ?? 0);

const centro = (co?: number) => (co && co < 4 ? ` · CO ${co}` : "");

export const InicioEmisionesPorEstado: React.FC<{
  emisiones: Emision[];
  cargando: boolean;
}> = ({ emisiones, cargando }) => (
  <Card
    title="Emisiones papel por estado"
    extra={<Link to="/generacionPapel">Ir a Generación papel</Link>}
    style={{ height: "100%" }}
  >
    {cargando ? (
      <Skeleton active paragraph={{ rows: 5 }} />
    ) : emisiones.length === 0 ? (
      <Empty description="No hay emisiones en el período" />
    ) : (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {GRUPOS.map((g) => {
          const delGrupo = emisiones
            .filter((e) => g.estados.includes(e.estado))
            .sort(masRecientes);
          return (
            <div
              key={g.clave}
              style={{
                background: g.fondo,
                borderRadius: 10,
                padding: 12,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  fontWeight: 600,
                  color: g.tinta,
                }}
              >
                <span>{g.titulo}</span>
                <span>{delGrupo.length}</span>
              </div>
              {delGrupo.slice(0, MAX_POR_GRUPO).map((e) => (
                <div
                  key={e.id_emision}
                  style={{
                    background: "#fff",
                    border: `1px solid ${g.borde}`,
                    borderRadius: 8,
                    padding: "8px 10px",
                    fontSize: 12,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <b style={{ fontSize: 13 }}>
                    {e.servicio} · {e.distribuidora}
                  </b>
                  <span style={{ color: paleta.textoSuave }}>
                    {formatoNumero(Number(e.comprobantes) || 0)} comprobantes
                    {centro(e.centroOperativo)}
                  </span>
                  <span style={{ color: paleta.textoSuave }}>
                    {e.fecha?.replace(/\s+/g, "")}
                  </span>
                </div>
              ))}
              {delGrupo.length > MAX_POR_GRUPO && (
                <Link to="/generacionPapel" style={{ fontSize: 12, fontWeight: 500 }}>
                  y {delGrupo.length - MAX_POR_GRUPO} más
                </Link>
              )}
            </div>
          );
        })}
      </div>
    )}
  </Card>
);
