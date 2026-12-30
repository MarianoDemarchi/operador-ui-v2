import { useMutation } from "@tanstack/react-query";
import { InformeError, InformesApi } from "../../../api/informes.api";
import { actionFeedback } from "../../feedback/ActionFeedback";
import type { InformeLdcPedido } from "../models/informe-ldc.model";

type Pedido = Omit<InformeLdcPedido, "accion">;

// La Lambda responde 400 con un motivo en español; se muestra tal cual.
const mensajeServidor = (error: unknown) =>
  error instanceof InformeError && error.status === 400
    ? error.message
    : undefined;

export const useInformeLdc = () => {
  const descargar = useMutation({
    mutationFn: (pedido: Pedido) => InformesApi.ldcDescargar(pedido),
    onMutate: () => actionFeedback.loading("informeDescarga"),
    onSuccess: () => actionFeedback.success("informeDescarga"),
    onError: (error) =>
      actionFeedback.error("informeDescarga", mensajeServidor(error)),
  });

  const enviarMail = useMutation({
    mutationFn: (pedido: Pedido) => InformesApi.ldcEmail(pedido),
    onMutate: () => actionFeedback.loading("informeMail"),
    onSuccess: () => actionFeedback.success("informeMail"),
    onError: (error) =>
      actionFeedback.error("informeMail", mensajeServidor(error)),
  });

  return { descargar, enviarMail };
};
