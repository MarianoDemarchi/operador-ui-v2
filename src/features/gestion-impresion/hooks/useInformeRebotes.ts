import { useMutation } from "@tanstack/react-query";
import { InformeError, InformesApi } from "../../../api/informes.api";
import { actionFeedback } from "../../feedback/ActionFeedback";
import type { InformeRebotesPedido } from "../models/informe-rebotes.model";

type Pedido = Omit<InformeRebotesPedido, "accion">;

// La Lambda responde 400 con un motivo en español; se muestra tal cual.
const mensajeServidor = (error: unknown) =>
  error instanceof InformeError && error.status === 400
    ? error.message
    : undefined;

export const useInformeRebotes = () => {
  const descargar = useMutation({
    mutationFn: (pedido: Pedido) =>
      InformesApi.rebotesDescargar(pedido),
    onMutate: () => actionFeedback.loading("informeDescarga"),
    onSuccess: () => actionFeedback.success("informeDescarga"),
    onError: (error) =>
      actionFeedback.error("informeDescarga", mensajeServidor(error)),
  });

  const enviarMail = useMutation({
    mutationFn: (pedido: Pedido) =>
      InformesApi.rebotesEmail(pedido),
    onMutate: () => actionFeedback.loading("informeMail"),
    onSuccess: () => actionFeedback.success("informeMail"),
    onError: (error) =>
      actionFeedback.error("informeMail", mensajeServidor(error)),
  });

  return { descargar, enviarMail };
};
