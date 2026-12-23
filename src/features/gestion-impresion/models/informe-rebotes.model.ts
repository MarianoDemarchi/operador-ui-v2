// Contrato del informe de rebotes en la Lambda de porciones (ver docs/informes.md).
export type DistribuidoraRebotes = "CENTRO" | "CUYO";

export interface InformeRebotesPedido {
  accion: "descargar" | "email";
  fecha_desde: string; // AAAA-MM-DD
  fecha_hasta: string; // AAAA-MM-DD
  distribuidora: DistribuidoraRebotes | null; // null = todas
  destinatarios?: string[];
}

export interface InformeRebotesDescarga {
  url: string;
  nombre_archivo: string;
  expira_en_segundos: number;
  filas: number;
  total_rebotes: number;
}

export interface InformeRebotesEmail {
  enviado: boolean;
  destinatarios: string[];
  nombre_archivo: string;
  filas: number;
  total_rebotes: number;
}
