import ApiClient from "./client/client";
import type {
  InformeLdcDescarga,
  InformeLdcEmail,
  InformeLdcPedido,
} from "../features/gestion-impresion/models/informe-ldc.model";
import type {
  InformeRebotesDescarga,
  InformeRebotesEmail,
  InformeRebotesPedido,
} from "../features/gestion-impresion/models/informe-rebotes.model";

// Los informes viven en la Lambda de porciones (docs-update-porciones), que
// distingue el pedido por «informe» ("rebotes" o "ldc"). Integración no proxy: HTTP
// responde 200 y el estado real viene en { statusCode, body } (body en string).
const RUTA = "/operadorp/porciones";

export class InformeError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Informe = "rebotes" | "ldc";
type Accion = "descargar" | "email";
type Pedido = Omit<InformeRebotesPedido, "accion">;
type PedidoLdc = Omit<InformeLdcPedido, "accion">;

const pedir = async <T>(
  informe: Informe,
  accion: Accion,
  pedido: Pedido | PedidoLdc,
) => {
  const res = await ApiClient.client.post(RUTA, {
    ...pedido,
    informe,
    accion,
  });
  const status = Number(res.data?.statusCode ?? 500);
  let body: unknown = res.data?.body;
  try {
    body = typeof body === "string" ? JSON.parse(body) : body;
  } catch {
    body = undefined;
  }
  if (status !== 200) {
    const message = (body as { message?: string } | undefined)?.message;
    throw new InformeError(status, message ?? "No se pudo generar el informe.");
  }
  return body as T;
};

export const InformesApi = {
  rebotesDescargar: (pedido: Pedido) =>
    pedir<InformeRebotesDescarga>("rebotes", "descargar", pedido),
  rebotesEmail: (pedido: Pedido) =>
    pedir<InformeRebotesEmail>("rebotes", "email", pedido),
  ldcDescargar: (pedido: PedidoLdc) =>
    pedir<InformeLdcDescarga>("ldc", "descargar", pedido),
  ldcEmail: (pedido: PedidoLdc) =>
    pedir<InformeLdcEmail>("ldc", "email", pedido),
};
