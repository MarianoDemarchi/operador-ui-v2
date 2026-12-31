import { PageHeader } from "../../../layout/PageHeader";

export const LotesLegacyHeader: React.FC<{
  onReload: () => void;
  isFetching: boolean;
}> = ({ onReload, isFetching }) => (
  <PageHeader
    titulo="Gestión de envíos digitales (legacy)"
    descripcion="Crea y administra envíos, valida datos de clientes con archivos muestrero, carga archivos comunes y actualiza métricas de envío."
    onReload={onReload}
    recargando={isFetching}
    etiquetaRecargar="Recargar envíos"
  />
);
