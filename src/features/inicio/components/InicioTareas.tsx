import { Card, Empty, Skeleton, Tag } from "antd";
import { Link } from "react-router-dom";
import type { Tarea } from "../../tareas/models/tarea.model";
import { paleta } from "../../../theme/theme.operador";
import { tareaExcedida } from "../../tareas/components/columns";

const MAX_TAREAS = 4;

export const InicioTareas: React.FC<{ tareas: Tarea[]; cargando: boolean }> = ({
  tareas,
  cargando,
}) => (
  <Card
    title="Tareas pendientes"
    extra={<Link to="/tareas">Ir a Tareas</Link>}
  >
    {cargando ? (
      <Skeleton active paragraph={{ rows: 3 }} />
    ) : tareas.length === 0 ? (
      <Empty description="No hay tareas pendientes" />
    ) : (
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {tareas.slice(0, MAX_TAREAS).map((t) => (
          <li key={`${t.id_lote}-${t.tipo_tarea}`} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <Tag color={t.tipo_tarea === "reenvio" ? "orange" : "blue"} style={{ marginTop: 2 }}>
              {t.tipo_tarea === "reenvio" ? "Reenvío" : t.tipo_tarea === "reporte" ? "Reporte" : t.tipo_tarea}
            </Tag>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {t.l_nombre || t.nombre}
              </div>
              <div style={{ fontSize: 12, color: paleta.textoSuave }}>
                {t.accion_pendiente}
                {tareaExcedida(t) && t.tiempo_excedido ? ` · excedida ${t.tiempo_excedido}` : " · en plazo"}
              </div>
            </div>
          </li>
        ))}
        {tareas.length > MAX_TAREAS && (
          <li>
            <Link to="/tareas" style={{ fontSize: 12, fontWeight: 500 }}>
              y {tareas.length - MAX_TAREAS} más
            </Link>
          </li>
        )}
      </ul>
    )}
  </Card>
);
