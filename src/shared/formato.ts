// Fechas y números como los muestran las pantallas del portal (MAN-1100).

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

// Para ordenar columnas de fecha: una fecha ilegible va al final.
export const tiempoDeFecha = (texto?: unknown): number =>
  parseFecha(texto)?.getTime() ?? 0;

const normalizar = (v: unknown): string =>
  String(v ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

// Búsqueda de las grillas: sin mayúsculas ni tildes, en cualquiera de los campos.
export const coincide = (busqueda: string, ...campos: unknown[]): boolean => {
  const q = normalizar(busqueda).trim();
  if (!q) return true;
  return campos.some((c) => normalizar(c).includes(q));
};

// Opciones para los filtros de columna de antd, a partir de los datos.
export const opcionesDeFiltro = <T,>(
  filas: T[],
  campo: (fila: T) => unknown,
): { text: string; value: string }[] =>
  [...new Set(filas.map((f) => String(campo(f) ?? "")).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "es"))
    .map((v) => ({ text: v, value: v }));
