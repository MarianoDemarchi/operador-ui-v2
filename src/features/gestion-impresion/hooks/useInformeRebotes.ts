import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { InformesApi } from "../../../api/informes.api";
import { actionFeedback } from "../../feedback/ActionFeedback";
import type { InformeRebotesPedido } from "../models/informe-rebotes.model";

type Pedido = Omit<InformeRebotesPedido, "accion">;

// La Lambda responde 400 con un motivo en español; se muestra tal cual.
const mensajeServidor = (error: unknown) =>
  isAxiosError(error) && error.response?.status === 400
    ? (error.response.data as { message?: string })?.message
    : undefined;

export const useInformeRebotes = () => {
  const descargar = useMutation({
    mutationFn: async (pedido: Pedido) =>
      (await InformesApi.rebotesDescargar(pedido)).data,
    onMutate: () => actionFeedback.loading("informeDescarga"),
    onSuccess: () => actionFeedback.success("informeDescarga"),
    onError: (error) =>
      actionFeedback.error("informeDescarga", mensajeServidor(error)),
  });

  const enviarMail = useMutation({
    mutationFn: async (pedido: Pedido) =>
      (await InformesApi.rebotesEmail(pedido)).data,
    onMutate: () => actionFeedback.loading("informeMail"),
    onSuccess: () => actionFeedback.success("informeMail"),
    onError: (error) =>
      actionFeedback.error("informeMail", mensajeServidor(error)),
  });

  return { descargar, enviarMail };
};
