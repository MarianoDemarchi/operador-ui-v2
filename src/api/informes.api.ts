import ApiClient from "./client/client";
import type {
  InformeRebotesDescarga,
  InformeRebotesEmail,
  InformeRebotesPedido,
} from "../features/gestion-impresion/models/informe-rebotes.model";

// El informe vive en la Lambda de porciones (docs-update-porciones), que
// distingue el pedido por «informe: "rebotes"». Integración no proxy: HTTP
// responde 200 y el estado real viene en { statusCode, body } (body en string).
const RUTA = "/operadorp/porciones";

export class InformeError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Pedido = Omit<InformeRebotesPedido, "accion">;

const pedir = async <T>(accion: InformeRebotesPedido["accion"], pedido: Pedido) => {
  const res = await ApiClient.client.post(RUTA, {
    ...pedido,
    informe: "rebotes",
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
    pedir<InformeRebotesDescarga>("descargar", pedido),
  rebotesEmail: (pedido: Pedido) => pedir<InformeRebotesEmail>("email", pedido),
};
