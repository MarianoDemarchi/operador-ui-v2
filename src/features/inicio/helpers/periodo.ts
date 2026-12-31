// Utilidades de fecha y período para los indicadores de Inicio.

export type Periodo = "hoy" | "semana" | "mes";

export const PERIODOS: { value: Periodo; label: string }[] = [
  { value: "hoy", label: "Hoy" },
  { value: "semana", label: "7 días" },
  { value: "mes", label: "Mes" },
];

// Las APIs devuelven fechas como «DD/MM/AAAA[ HH:MM[:SS]]» (lotes) o con
// espacios sueltos (emisiones); se acepta también ISO «AAAA-MM-DD…».
// Devuelve null si no se puede leer: esa fila no suma a los indicadores.
export const parseFecha = (texto?: unknown): Date | null => {
  if (texto === null || texto === undefined || texto === "") return null;
  const limpio = String(texto).trim().replace(/\s*\/\s*/g, "/");

  const dmy = limpio.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/,
  );
  if (dmy) {
    const [, d, m, a, h = "0", min = "0", s = "0"] = dmy;
    const fecha = new Date(+a, +m - 1, +d, +h, +min, +s);
    return isNaN(fecha.getTime()) ? null : fecha;
  }

  const iso = limpio.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[ T]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/,
  );
  if (iso) {
    const [, a, m, d, h = "0", min = "0", s = "0"] = iso;
    const fecha = new Date(+a, +m - 1, +d, +h, +min, +s);
    return isNaN(fecha.getTime()) ? null : fecha;
  }

  return null;
};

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

// Las respuestas de las APIs se tipan con `as`; si una no trae una lista
// (error del backend, otra forma), se trata como vacía en vez de romper la página.
export const comoLista = <T,>(valor: unknown): T[] =>
  Array.isArray(valor) ? (valor as T[]) : [];

const numero = new Intl.NumberFormat("es-AR");
export const formatoNumero = (n: number): string => numero.format(n);

export const formatoPorcentaje = (parte: number, total: number): string =>
  total > 0
    ? `${((parte / total) * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })} %`
    : "–";
