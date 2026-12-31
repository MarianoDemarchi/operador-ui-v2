// Contrato del informe de hojas LDC y carátulas en la Lambda de porciones
// (ver docs/informes.md).
import type { DistribuidoraRebotes } from "./informe-rebotes.model";

export type ServicioLdc = "FAC" | "FAR" | "AVD" | "NOT" | "AVR";

// Qué se calcula: facturas, listado de control (ldc), carátulas y no impresas.
export type TipoLdc = "facturas" | "ldc" | "caratulas" | "facturas_noimp";

export interface InformeLdcPedido {
  accion: "descargar" | "email";
  fecha_desde: string; // AAAA-MM-DD
  fecha_hasta: string; // AAAA-MM-DD
  distribuidora: DistribuidoraRebotes | null; // null = todas
  servicios: ServicioLdc[]; // vacío = todos
  tipos: TipoLdc[]; // vacío = todos
  destinatarios?: string[];
}

// Solo trae las claves de los tipos pedidos.
export type InformeLdcTotales = Partial<Record<TipoLdc, number>>;

// Resumen del período por distribuidora y servicio.
export type InformeLdcResumen = InformeLdcTotales & {
  distribuidora: string;
  servicio: ServicioLdc;
};

export interface InformeLdcDescarga {
  url: string;
  nombre_archivo: string;
  expira_en_segundos: number;
  filas: number;
  tipos: TipoLdc[];
  resumen: InformeLdcResumen[];
  totales: InformeLdcTotales;
}

export interface InformeLdcEmail {
  enviado: boolean;
  destinatarios: string[];
  nombre_archivo: string;
  filas: number;
  tipos: TipoLdc[];
  resumen: InformeLdcResumen[];
  totales: InformeLdcTotales;
}
