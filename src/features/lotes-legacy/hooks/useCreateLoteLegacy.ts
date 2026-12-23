import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LotesLegacyApi } from "../../../api/lotes-legacy";
import { actionFeedback } from "../../feedback/ActionFeedback";
import type { CrearLotePayload } from "../models/lote-legacy-crear.model";

const buildFormData = (payload: CrearLotePayload) => {
  const fd = new FormData();
  fd.append("file", JSON.stringify(payload));
  return fd;
};

export const useCreateLoteLegacy = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CrearLotePayload) =>
      LotesLegacyApi.crear(buildFormData(payload)),

    onMutate: () => actionFeedback.loading("crear"),

    onSuccess: () => {
      actionFeedback.success("crear");
      queryClient.invalidateQueries({ queryKey: ["lotes-legacy"] });
      // «Crear lote» se usa desde Envíos V2: refrescar también su listado.
      queryClient.invalidateQueries({ queryKey: ["lotes"] });
    },

    onError: () => actionFeedback.error("crear"),
  });
};
// La muestra no crea un lote: no recarga la lista para no afectar el drawer
// abierto mientras el operador espera los correos de muestra.
export const useCreateLoteLegacyMuestra = () =>
  useMutation({
    mutationFn: (payload: CrearLotePayload) =>
      LotesLegacyApi.crearMuestra(buildFormData(payload)),

    onMutate: () => actionFeedback.loading("muestra"),

    onSuccess: () => actionFeedback.success("muestra"),

    onError: () => actionFeedback.error("muestra"),
  });
