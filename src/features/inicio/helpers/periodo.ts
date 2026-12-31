// Período de los indicadores de Inicio. Fechas y formato: shared/formato.ts.
import { parseFecha } from "../../../shared/formato";

export {
  comoLista,
  formatoNumero,
  formatoPorcentaje,
  parseFecha,
} from "../../../shared/formato";

export type Periodo = "hoy" | "semana" | "mes";

export const PERIODOS: { value: Periodo; label: string }[] = [
  { value: "hoy", label: "Hoy" },
  { value: "semana", label: "7 días" },
  { value: "mes", label: "Mes" },
];

export const inicioDelPeriodo = (periodo: Periodo, ahora = new Date()): Date => {
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  if (periodo === "hoy") return hoy;
  if (periodo === "semana") {
    return new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 6);
  }
  return new Date(hoy.getFullYear(), hoy.getMonth(), 1);
};

export const enPeriodo = (
  texto: unknown,
  periodo: Periodo,
  ahora = new Date(),
): boolean => {
  const fecha = parseFecha(texto);
  return fecha !== null && fecha >= inicioDelPeriodo(periodo, ahora);
};
