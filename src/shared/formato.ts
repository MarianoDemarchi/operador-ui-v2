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

// Cantidades: la API puede mandarlas como número, como texto ("12480",
// "12.480", "12,480", " 380 ") o vacías. null = sin dato, que no es lo mismo
// que 0: antes un texto con separador de miles quedaba en 0 o vacío.
export const aNumero = (v: unknown): number | null => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (v == null) return null;
  const t = String(v).replace(/\s/g, "");
  if (!t) return null;
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(t)) return Number(t.replace(/[.,]/g, ""));
  const n = Number(t.replace(",", "."));
  return Number.isFinite(n) ? n : null;
};

// Para mostrar: el número formateado; si no se puede leer, el texto tal cual
// llegó, y «—» si no vino nada.
export const mostrarCantidad = (v: unknown): string => {
  const n = aNumero(v);
  if (n != null) return formatoNumero(n);
  const t = String(v ?? "").trim();
  return t || "—";
};

export const porcentajeDe = (parte: unknown, total: unknown): string => {
  const p = aNumero(parte);
  const t = aNumero(total);
  return p != null && t ? formatoPorcentaje(p, t) : "";
};

// Rebote alto: desde este porcentaje de mensajes rebotados la fila avisa.
export const UMBRAL_REBOTE_ALTO = 0.05;

export const tasaDeRebote = (rebotados: unknown, mensajes: unknown): number | null => {
  const r = aNumero(rebotados);
  const m = aNumero(mensajes);
  return r != null && m ? r / m : null;
};

export const reboteAlto = (rebotados: unknown, mensajes: unknown): boolean =>
  (tasaDeRebote(rebotados, mensajes) ?? 0) >= UMBRAL_REBOTE_ALTO;

export const ordenarCantidad = (a: unknown, b: unknown): number =>
  (aNumero(a) ?? -1) - (aNumero(b) ?? -1);
