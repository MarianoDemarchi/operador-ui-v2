export type TonoEstado = "exito" | "info" | "aviso" | "error" | "neutro";

// Estados de lotes de envío (V2 y legacy).
export const tonoDeLote = (estado: string): TonoEstado => {
  switch (estado) {
    case "Enviado OK":
      return "exito";
    case "Preparado OK":
      return "info";
    case "Preparado ERROR":
    case "Error":
      return "error";
    case "Preparando":
    case "Enviando":
      return "aviso";
    default:
      return "neutro";
  }
};

export const loteEnCurso = (estado: string) =>
  estado === "Preparando" || estado === "Enviando";

// Los ID de lote pueden ser muy largos: se muestran el principio y el final.
export const abreviarId = (id: string, max = 10): string =>
  id.length <= max ? id : `${id.slice(0, 5)}…${id.slice(-4)}`;
