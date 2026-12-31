import { PageHeader } from "../../../layout/PageHeader";

export const EmisionHeader: React.FC<{
  onReload: () => void;
  isFetching: boolean;
}> = ({ onReload, isFetching }) => (
  <PageHeader
    titulo="Gestión de documentos"
    descripcion="Emisiones destinadas a impresión en papel: generar documentos, subir archivos, enviar adjuntos por email, notificar informes por Telegram y cargar porciones."
    onReload={onReload}
    recargando={isFetching}
    etiquetaRecargar="Recargar emisiones"
  />
);
