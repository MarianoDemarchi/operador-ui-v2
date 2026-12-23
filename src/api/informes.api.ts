import ApiClient from "./client/client";
import type {
  InformeRebotesDescarga,
  InformeRebotesEmail,
  InformeRebotesPedido,
} from "../features/gestion-impresion/models/informe-rebotes.model";

// Ruta del endpoint en API Gateway; configurable hasta que quede definida.
const REBOTES_PATH =
  import.meta.env.VITE_INFORME_REBOTES_PATH || "/operador-api/informes/rebotes";

export const InformesApi = {
  rebotesDescargar: (pedido: Omit<InformeRebotesPedido, "accion">) =>
    ApiClient.client.post<InformeRebotesDescarga>(REBOTES_PATH, {
      ...pedido,
      accion: "descargar",
    }),

  rebotesEmail: (pedido: Omit<InformeRebotesPedido, "accion">) =>
    ApiClient.client.post<InformeRebotesEmail>(REBOTES_PATH, {
      ...pedido,
      accion: "email",
    }),
};
