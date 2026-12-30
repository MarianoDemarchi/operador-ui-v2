// Contrato del informe de hojas LDC y carátulas en la Lambda de porciones
// (ver docs/informes.md).
import type { DistribuidoraRebotes } from "./informe-rebotes.model";

export type ServicioLdc = "FAC" | "FAR" | "AVD" | "NOT" | "AVR";

export interface InformeLdcPedido {
  accion: "descargar" | "email";
  fecha_desde: string; // AAAA-MM-DD
  fecha_hasta: string; // AAAA-MM-DD
  distribuidora: DistribuidoraRebotes | null; // null = todas
  servicio: ServicioLdc | null; // null = todos
  destinatarios?: string[];
}

export interface InformeLdcTotales {
  ldc: number;
  caratulas: number;
  facturas_noimp: number;
}

export interface InformeLdcDescarga {
  url: string;
  nombre_archivo: string;
  expira_en_segundos: number;
  filas: number;
  totales: InformeLdcTotales;
}

export interface InformeLdcEmail {
  enviado: boolean;
  destinatarios: string[];
  nombre_archivo: string;
  filas: number;
  totales: InformeLdcTotales;
}
