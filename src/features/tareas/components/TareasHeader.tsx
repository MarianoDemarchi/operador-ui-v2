import { PageHeader } from "../../../layout/PageHeader";

export const TareaHeader: React.FC<{ onReload: () => void }> = ({
  onReload,
}) => (
  <PageHeader
    titulo="Acciones pendientes"
    descripcion="Acciones pendientes que requieren intervención del operador."
    onReload={onReload}
    etiquetaRecargar="Recargar tareas"
  />
);
