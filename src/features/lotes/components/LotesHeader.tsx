import type { ReactNode } from "react";
import { PageHeader } from "../../../layout/PageHeader";

export const LotesHeader: React.FC<{
  onReload: () => void;
  actions?: ReactNode;
}> = ({ onReload, actions }) => (
  <PageHeader
    titulo="Gestión de envíos digitales"
    descripcion="Estado, progreso y resultados de los envíos."
    onReload={onReload}
    etiquetaRecargar="Recargar envíos"
    acciones={actions}
  />
);
